# VPRO Playwright Automation

TypeScript and Playwright automation project using the Page Object Model (POM). It currently automates manual test cases `TC-DEV-001` through `TC-HOME-001`.

## Prerequisites

- Node.js 18 or later
- npm
- Internet access to the configured VPRO website
- Chromium installed by Playwright
- Valid student credentials in `../FastAPI/.env`

The credentials file must contain:

```dotenv
username=<student-email-or-mobile>
password=<student-password>
```

Never commit credentials or screenshots containing credentials.

## Setup

```powershell
npm install
npx playwright install chromium
```

## Run Tests

```powershell
npm test
npm run test:headed
npm run report
```

Useful commands:

```powershell
npx playwright test tests/student-login.spec.ts
npx playwright test -g "TC-AUTH-001"
npx playwright test --debug
npx playwright test tests/student-login.spec.ts -g "TC-AUTH-001" --trace on
```

## Project Layout

```text
vpro-playwright-tests/
├── config/config.json
├── src/pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── ProfilePage.ts
│   └── StudentPage.ts
├── src/utils/
│   ├── environment.ts
│   └── testData.ts
├── tests/
│   └── student-login.spec.ts
├── playwright.config.ts
├── tsconfig.json
├── README.md
└── PROJECT_STRUCTURE.md
```

See `PROJECT_STRUCTURE.md` for detailed architecture and extension instructions.

## Environment Configuration

`config/config.json` contains the available environments and active environment:

```json
{
  "environments": {
    "dev": { "baseurl": "https://vproskills.com" },
    "production": { "baseurl": "https://vproskills.com" }
  },
  "activeEnvironment": "dev"
}
```

The active environment supplies `baseURL` to `playwright.config.ts`.

## Page Object Model

- `tests/` contains test scenarios and assertions.
- `src/pages/` contains reusable locators and UI actions.
- `src/utils/` contains environment and test-data helpers.
- `BasePage.ts` contains common navigation behavior.

When adding functionality:

1. Create or update a page object.
2. Keep locators and interactions within the page object.
3. Keep test intent and expected outcomes in the spec file.
4. Use reusable utility functions for credentials and configuration.

## Automated Coverage

- `TC-DEV-001` — Default environment configuration
- `TC-AUTH-001` — Valid student login
- `TC-AUTH-002` — Invalid password
- `TC-AUTH-003` — Invalid username/mobile
- `TC-AUTH-004` — Required login fields
- `TC-AUTH-005` — Password visibility control
- `TC-AUTH-006` — Logout
- `TC-AUTH-007` — Protected-page access after logout
- `TC-NAV-001` — Student navigation
- `TC-HOME-001` — Student dashboard details

## Reports and Evidence

- `playwright-report/` contains the HTML report.
- `test-results/` contains screenshots, videos, traces, and failure context.

Do not store live student passwords in evidence files.

## Live-Session Safety

The automation must not click, open, or join live sessions, Zoom links, or live-class controls. Course and attendance information may be checked only through non-joining UI elements.
