# Learning Playwright

A hands-on Playwright learning project written in TypeScript. The examples cover
the test runner, browser contexts, code generation, test annotations, navigation,
locators, saved browser sessions, and custom test reporting.

## Prerequisites

- Node.js 20 or later
- npm
- Internet access for the live sites used by the tests

## Setup

```bash
git clone https://github.com/kartikapriya/LearningPlaywright.git
cd LearningPlaywright
npm ci
npx playwright install chromium
```

The current [Playwright configuration](playwright.config.ts) enables only the
`chromium` project. Firefox and WebKit project definitions are commented out.

Playwright's bundled Chromium is used by default. This is not necessarily the
branded Google Chrome application installed on your computer.

## Run tests

Run every discovered test in Chromium:

```bash
npx playwright test --project=chromium
```

Run one test file:

```bash
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts --project=chromium
```

Run a file by name:

```bash
npx playwright test practice.spec.ts --project=chromium
```

Use headed mode to see the browser:

```bash
npx playwright test --project=chromium --headed
```

List all discovered tests:

```bash
npx playwright test --list
```

Open the HTML report from the latest run:

```bash
npx playwright show-report
```

## Project structure

```text
LearningPlaywright/
├── .github/workflows/playwright.yml
├── docs/images/
│   ├── browser-contexts.webp
│   ├── codegen-login.webp
│   ├── codex-test-shortcut.webp
│   ├── dropdown-controls.webp
│   ├── prompts.md
│   ├── table-pagination.webp
│   └── viewport-emulation.webp
├── tests/
│   ├── 01_Playwright_Basic/
│   ├── 02_Test_Annotations/
│   ├── 03_Playwright_Codegen/
│   ├── 04_BCP_Browser_BrowserContext_Page/
│   ├── 05_Locator_Commands/
│   ├── 06_Playwright_Locators/
│   ├── 07_Session_Storage/
│   └── 08_CustomReporter/
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## Learning topics

### 01. Playwright basics

[tests/01_Playwright_Basic](tests/01_Playwright_Basic) starts with a simple
title assertion, then demonstrates:

- Multiple browser contexts for separate user sessions
- Manual Playwright library lifecycle management
- Navigation to a live site
- Small practice tests

Run the first test:

```bash
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts --project=chromium
```

### 02. Test annotations

[tests/02_Test_Annotations](tests/02_Test_Annotations) demonstrates:

- `test.skip()` for skipped tests
- `test.fixme()` for unfinished tests
- `test.fail()` for expected failures
- `test.slow()` for a longer timeout
- `test.describe()` for grouped tests

```bash
npx playwright test tests/02_Test_Annotations/ --project=chromium
```

### 03. Codegen

[tests/03_Playwright_Codegen](tests/03_Playwright_Codegen) contains a test
recorded with Playwright Codegen. It fills a cart login form and checks the
invalid-credentials message.

```bash
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
npx playwright test tests/03_Playwright_Codegen/ --project=chromium
```

### 04. Browser, context, and page

[tests/04_BCP_Browser_BrowserContext_Page](tests/04_BCP_Browser_BrowserContext_Page)
shows the browser-to-context-to-page hierarchy. One example creates desktop and
mobile contexts with different viewports, locales, time zones, and touch settings.

```bash
npx playwright test tests/04_BCP_Browser_BrowserContext_Page/ --project=chromium
```

### 05. Navigation and locator commands

[tests/05_Locator_Commands](tests/05_Locator_Commands) covers navigation options,
CSS selectors, XPath, form fields, and login error messages.

The folder also contains XPath reference images:

- [xpath_practice.png](tests/05_Locator_Commands/xpath_practice.png)
- [rel_Vs_Abs_xpath.png](tests/05_Locator_Commands/rel_Vs_Abs_xpath.png)

```bash
npx playwright test tests/05_Locator_Commands/ --project=chromium
```

### 06. Playwright locators

[tests/06_Playwright_Locators](tests/06_Playwright_Locators) uses locators to
interact with Wingify, CURA Healthcare, and TTA Cart pages. It includes CSS,
XPath, placeholder, role, and accessible-name examples.

```bash
npx playwright test tests/06_Playwright_Locators/ --project=chromium
```

### 07. Session storage

[tests/07_Session_Storage](tests/07_Session_Storage) demonstrates how to save a
Wingify login session and reuse it in later tests. `SessionStorage.ts` reads
`VWO_USER` and `VWO_PASS` from the environment, signs in, and writes
`user-session.json`. The dashboard tests then load that file with
`storageState`.

```bash
npx playwright test tests/07_Session_Storage/ --project=chromium
```

### 08. Custom reporter and attachments

[tests/08_CustomReporter](tests/08_CustomReporter) contains TTA Cart examples
that demonstrate test-step attachments. One example captures a screenshot for
each step and attaches it to the test report; the other enables screenshots,
video, and trace recording for the test.

```bash
npx playwright test tests/08_CustomReporter/ --project=chromium
```

## Useful concepts

### Test runner vs library mode

Files under `tests/**/*.spec.ts` use `@playwright/test` and are run by the
Playwright test runner. The `.ts` files in the basic examples import `playwright`
directly and manage the browser, context, and page lifecycle themselves.

### `isVisible()` vs `toBeVisible()`

`isVisible()` returns a boolean immediately:

```ts
const visible = await page.locator('#heading').isVisible();
```

`toBeVisible()` is an assertion that waits and retries until the element becomes
visible or the assertion timeout expires:

```ts
await expect(page.locator('#heading')).toBeVisible();
```

Use `toBeVisible()` when the test should fail if the element is not visible.

### Waiting

Avoid fixed delays when an expectation or locator action can wait for the page
state. For an intentional two-second pause, use:

```ts
await page.waitForTimeout(2000);
```

## Configuration

The [Playwright configuration](playwright.config.ts) currently sets:

- `testDir: './tests'`
- `fullyParallel: true`
- One enabled project named `chromium`
- `forbidOnly: !!process.env.CI`
- Two retries on CI and no retries locally
- The HTML reporter
- Traces on the first retry

To enable Firefox or WebKit, uncomment their project blocks in the configuration
and install the corresponding browser binaries.

## CI

The [GitHub Actions workflow](.github/workflows/playwright.yml) installs
dependencies and Chromium, runs the Playwright tests, and uploads the HTML report
as an artifact.

The workflow runs on pushes and pull requests to `main` or `master`.
