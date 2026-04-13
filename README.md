# Playwright Cross-Browser Testing

[![Playwright Tests](https://github.com/Djones-qa/-playwright-cross-browser-testing/actions/workflows/playwright.yml/badge.svg)](https://github.com/Djones-qa/-playwright-cross-browser-testing/actions/workflows/playwright.yml)

End-to-end cross-browser test suite for [SauceDemo](https://www.saucedemo.com) using [Playwright](https://playwright.dev).

## Browsers

| Browser | Environment |
|---|---|
| Chromium | Local + CI |
| Firefox | CI |
| WebKit (Safari) | CI |
| Mobile Chrome (Pixel 5) | CI |
| Mobile Safari (iPhone 12) | CI |

> Firefox and WebKit run in CI via GitHub Actions. Run locally with `--project=chromium` for fast feedback.

## Test Coverage

| Suite | Tests |
|---|---|
| Login | Display, valid/invalid credentials, empty fields, locked user, error clearing, page title |
| Inventory | Page load, product count, add to cart, cart navigation, sorting, burger menu, product images |
| Navigation & Network | API interception, console errors, logout, page reload, product detail, checkout flow |

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
# Local (chromium only)
npx playwright test --project=chromium

# Full cross-browser (CI / after installing all browsers)
npx playwright test --project=chromium --project=firefox --project=webkit

# View HTML report
npx playwright show-report
```

## Project Structure

```
├── .github/workflows/
│   └── playwright.yml        # CI cross-browser pipeline
├── pages/
│   └── SauceDemoPages.ts     # Page Object Models
├── tests/
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   └── navigation-network.spec.ts
└── playwright.config.ts
```
