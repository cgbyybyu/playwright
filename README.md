# Playwright Project

This project contains browser-based UI tests and HTTP API tests built with [Playwright Test](https://playwright.dev/).

## Prerequisites

- Git
- [Node.js](https://nodejs.org/) (LTS release recommended)
- npm (included with Node.js)

## Checkout and setup

From a terminal, clone the repository and enter its folder. Replace the
placeholders with the repository's Git URL and the folder created by the clone:

```text
git clone REPOSITORY_URL
cd REPOSITORY_DIRECTORY
```

Install the exact dependencies recorded in the lockfile:

```text
npm ci
```

Install all browser engines used by the configured desktop and mobile
projects. On Windows and macOS:

```text
npx playwright install chromium firefox webkit
```

On Linux, use this command to install the browsers and their required system
dependencies:

```text
npx playwright install --with-deps chromium firefox webkit
```

No environment variables are required for the default configuration. The API
tests use the public DummyJSON endpoints, and UI tests navigate to external
websites, so the computer needs network access to those services. API endpoint
overrides are documented under [Configuration](#configuration).

## Verify the setup

Each UI spec is run as-is in every configured UI project: desktop Chromium,
Firefox, and WebKit, plus the emulated Pixel 5 (Mobile Chrome) and iPhone 12
(Mobile Safari). You do not need separate test files for desktop and mobile
runs. Running the full suite includes the API project and all UI projects:

```text
npx playwright test
```

To run only one project:

```text
npx playwright test --project=api
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project="Mobile Chrome"
npx playwright test --project="Mobile Safari"
```

## Updating Playwright

Update the Playwright Test package:

```text
npm install -D @playwright/test@latest
```

## Running Tests

Run a specific test file:

```text
npx playwright test tests/ui/example.spec.ts
npx playwright test tests/api/getProduct/getProduct.spec.ts
```

## Linting

Linting is a mandatory step in this codebase before pushing code. Run the
linter and resolve all errors:

```powershell
npm run lint
```

Apply available automatic fixes:

```powershell
npm run lint:fix
```

### Lint rules

The lint configuration uses ESLint's recommended JavaScript rules, the
recommended TypeScript rules, and the Playwright recommended rules for tests.
Linted files must end with a newline; an additional blank line at the end is
not required.

Every test in `tests/**/*.ts` must have a title in this format:

```text
C00000002 - Adding items to the shopping cart
```

The ID must be `C` followed by eight digits, and each ID must be unique across
the test files. The title must also include a non-empty description after the
ID. The Playwright `expect-expect` rule warns when a test has no recognized
assertion; `checkItem` and `checkTotal` are recognized assertion helpers.

Run tests with the Playwright UI:

```text
npx playwright test --ui
```

## Test Report

The HTML report is generated after a test run. Open it with:

```powershell
npx playwright show-report
```

Failed test traces are also available in the HTML report when retries are enabled.

## Project Structure

- `pages/` - Reusable page objects that encapsulate page locators and actions
- `tests/ui/` - Browser-based UI test specifications
- `tests/api/` - HTTP API test specifications using Playwright's `request` fixture
- `config/apiUrls.ts` - Centralized API base URL and authentication URL configuration
- `playwright.config.ts` - Shared test configuration with separate API and browser projects
- `playwright-report/` - Generated HTML test report
- `test-results/` - Generated test artifacts
- `.github/workflows/playwright.yml` - GitHub Actions CI workflow

## Configuration

The shared configuration is in `playwright.config.ts`. The active projects are
`api`, `chromium`, `firefox`, `webkit`, `Mobile Chrome`, and `Mobile Safari`.
The mobile projects use Playwright's Pixel 5 and iPhone 12 device profiles.
Tests can run in parallel in local and CI runs; the configuration does not cap
the worker count. API tests run once without launching a browser, and browser
projects exclude API specifications.

API URLs are centralized in `config/apiUrls.ts`:

| URL | Environment variable | Default |
| --- | --- | --- |
| Product/base API | `API_BASE_URL` | `https://dummyjson.com` |
| Authentication API | `AUTH_API_URL` | `https://auth.dummyjson.com` |

Override either URL for a test run with PowerShell:

```powershell
$env:API_BASE_URL = "https://your-api.example.com"
$env:AUTH_API_URL = "https://your-auth-api.example.com"
npx playwright test --project=api
```

Environment variables set in this way apply only to the current PowerShell session. If they are not set, the exported `baseApiUrl` and `authUrl` values fall back to the defaults above.
