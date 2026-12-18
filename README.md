# Learning Playwright

A TypeScript project for learning browser automation with Playwright. The examples cover basic browser checks, browser and context lifecycle, multiple isolated browser contexts, and page navigation.

## Requirements

- Node.js 20 or later
- npm

## Setup

```bash
npm ci
npx playwright install chromium
```

## Running the tests

Run the Playwright Test suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/01_Chapter_Playwright_Basic/01_example.spec.ts
npx playwright test tests/01_Chapter_Playwright_Basic/04_cricbuzz_verify.spec.ts
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

The test runner uses Chromium by default. Several examples visit public websites, so they require an internet connection and may depend on changes or availability of those sites.

## Project structure

```text
tests/
  00_Tasks/
    Codegen_task.spec.ts
  01_Chapter_Playwright_Basic/
    01_example.spec.ts
    02_multiple_context.ts
    03_normal_pw.ts
    04_cricbuzz_verify.spec.ts
  02_Playwright_Codegen/
    05_tta_loginPage.spec.ts
  03_Test_Annotations/
    06_TTA_Annotations.spec.ts
    07_TTA_Describe.spec.ts
  04_BCP_Browser_BrowserContext_Page/
    08_BCP_Example.spec.ts
```

## Examples covered

### `tests/00_Tasks/Codegen_task.spec.ts` — generated login flow

- Opens the TTA Cart demo application.
- Fills the username and password fields.
- Submits the login form.
- Verifies that the `TTACart` heading is displayed after a successful login.

### `tests/02_Playwright_Codegen/05_tta_loginPage.spec.ts` — login validation

- Opens the TTA Cart demo application.
- Attempts to log in with invalid credentials.
- Verifies that the error message is visible and contains the expected text.

### `tests/01_Chapter_Playwright_Basic/01_example.spec.ts` — basic assertions and locators

- Uses the `test` and `expect` APIs from `@playwright/test`.
- Opens the Playwright website and checks that its title contains “Playwright”.
- Finds a link by its accessible role and name, clicks it, then verifies that the Installation heading is visible.
- Uses the `page` fixture provided by Playwright Test.

### `tests/01_Chapter_Playwright_Basic/02_multiple_context.ts` — isolated browser contexts

- Launches Chromium in headed mode (`headless: false`).
- Creates separate admin and viewer browser contexts, each with its own page.
- Opens the Cricbuzz login page in both contexts to demonstrate isolated sessions.
- Closes each context and then the browser.

This is a standalone API example, not a Playwright Test spec; its filename does not match the test runner’s default `*.spec.ts` / `*.test.ts` patterns.

### `tests/01_Chapter_Playwright_Basic/03_normal_pw.ts` — direct browser API

- Launches Chromium and creates a browser context and page directly.
- Opens Cricbuzz and prints the page title.
- Demonstrates explicitly closing the page, context, and browser.

This is also a standalone example rather than a Playwright Test spec, so it is not included in the default `npx playwright test` run.

### `tests/01_Chapter_Playwright_Basic/04_cricbuzz_verify.spec.ts` — page navigation smoke test

- Uses the Playwright Test `page` fixture.
- Navigates to the Cricbuzz homepage.
- Demonstrates a basic navigation test.

### `tests/03_Test_Annotations/06_TTA_Annotations.spec.ts` — test annotations

- Demonstrates `test.skip`, `test.only`, `test.fail`, `test.fixme`, and `test.slow`.
- Shows how to conditionally mark a test as fixed for a specific browser.
- Includes a focused example of the annotation APIs available in Playwright Test.
- The `test.only` and `test.fail` examples are commented out, so the suite is not filtered or marked to fail during normal runs.

### `tests/03_Test_Annotations/07_TTA_Describe.spec.ts` — grouped tests

- Groups TTA Cart login scenarios with `test.describe`.
- Covers valid and invalid login credentials.
- Uses `test.skip` to exclude the Cricbuzz news-page example.

### `tests/04_BCP_Browser_BrowserContext_Page/08_BCP_Example.spec.ts` — browser, context, and page lifecycle

- Launches Chromium in headless mode.
- Creates a browser context and a new page within that context.
- Demonstrates the direct `Browser`, `BrowserContext`, and `Page` APIs.
- Defines a lifecycle flow that closes the page, context, and browser.
- The TTA Cart navigation, page logging, and debug pause calls are currently commented out.
- The `run()` call is currently commented out, so the standalone function does not execute automatically.

This standalone script is intended for local browser lifecycle debugging rather than the automated test suite.

## Playwright configuration

[`playwright.config.ts`](./playwright.config.ts) sets `tests/` as the test directory, enables parallel test files, uses the HTML reporter, and collects a trace on the first retry. The explicit headed-mode setting is commented out, and the browser lifecycle example launches Chromium in headless mode (`headless: true`). CI runs use two retries and one worker; local runs use no retries. Chromium is the enabled browser project; Firefox, WebKit, mobile, and branded-browser projects are present as commented examples.

The GitHub Actions workflow installs dependencies and Playwright browsers, runs `npx playwright test`, and uploads the HTML report.
