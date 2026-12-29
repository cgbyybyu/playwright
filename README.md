# Playwright Project

This project contains browser-based UI tests and HTTP API tests built with [Playwright Test](https://playwright.dev/).

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS release recommended)
- npm

## Installation

Install the project dependencies:

```powershell
npm ci
```

Install the browsers used by Playwright:

```powershell
npx playwright install
```

On Linux, install the browsers and their system dependencies with:

```powershell
npx playwright install --with-deps
```

Check the installed Playwright version:

```powershell
npx playwright --version
```

## Updating Playwright

Update the Playwright Test package:

```powershell
npm install -D @playwright/test@latest
```

## Running Tests

Run the full test suite:

```powershell
npx playwright test
```

Run tests in a specific browser project:

```powershell
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run API tests:

```powershell
npx playwright test --project=api
```

Run a specific test file:

```powershell
npx playwright test tests/ui/example.spec.ts
npx playwright test tests/api/getProduct/getProduct.spec.ts
```

## Linting

Check the project for lint issues:

```powershell
npm run lint
```

Apply available automatic fixes:

```powershell
npm run lint:fix
```

Run tests with the Playwright UI:

```powershell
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

The shared configuration is in `playwright.config.ts`. UI tests run in parallel across Chromium, Firefox, and WebKit. API tests run once in the `api` project without launching a browser.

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
