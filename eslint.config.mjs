import js from '@eslint/js';
import playwright from 'eslint-plugin-playwright';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const seenTestIds = new Map();
const uniqueTestIdRule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      duplicate: 'Test management ID "{{id}}" is already used by another test.',
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        const callee = node.callee;
        const isTestCall =
          (callee.type === 'Identifier' && callee.name === 'test') ||
          (callee.type === 'MemberExpression' &&
            callee.object.type === 'Identifier' &&
            callee.object.name === 'test' &&
            callee.property.type === 'Identifier' &&
            ['only', 'skip', 'fixme', 'fail'].includes(callee.property.name));
        if (!isTestCall) {
          return;
        }

        const title = node.arguments[0];
        if (title?.type !== 'Literal' || typeof title.value !== 'string') {
          return;
        }

        const match = /^(C\d{8}) - .+$/.exec(title.value);
        if (!match) {
          return;
        }

        const id = match[1];
        if (seenTestIds.has(id)) {
          context.report({
            node: title,
            messageId: 'duplicate',
            data: { id },
          });
        } else {
          seenTestIds.set(id, true);
        }
      },
    };
  },
};

export default tseslint.config(
  {
    ignores: ['node_modules/**', 'playwright-report/**', 'test-results/**'],
  },
  {
    files: ['**/*.{js,cjs,mjs,ts}'],
    languageOptions: {
      globals: globals.node,
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      'eol-last': ['error', 'always'],
    },
  },
  {
    files: ['tests/**/*.ts'],
    ...playwright.configs['flat/recommended'],
    plugins: {
      playwright,
      local: {
        rules: {
          'unique-test-id': uniqueTestIdRule,
        },
      },
    },
    rules: {
      'playwright/expect-expect': [
        'warn',
        { assertFunctionNames: ['checkItem', 'checkTotal'] },
      ],
      'playwright/valid-title': [
        'error',
        {
          mustMatch: {
            test: [
              '^C\\d{8} - .+$',
              'Test titles must start with a test management ID (for example, C00000002 - Description)',
            ],
          },
        },
      ],
      'local/unique-test-id': 'error',
    },
  },
);
