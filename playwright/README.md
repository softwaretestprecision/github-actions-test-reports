# Playwright project (POM + fixtures, from video 4)

A small but real Playwright + TypeScript project against https://www.saucedemo.com that uses:
- **Page Objects** (`pages/`) holding locators and actions
- **Custom fixtures** (`fixtures/index.ts`) so tests ask for `loginPage`, `cartPage`, or an already logged-in `loggedIn` page instead of constructing anything
- **Test data** in one place (`data/users.ts`)
- `testIdAttribute: 'data-test'` so `getByTestId()` matches the site's `data-test` attributes

```
code/
├── data/users.ts
├── fixtures/index.ts        <- test.extend() with page objects
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   └── checkout.spec.ts
└── playwright.config.ts
```

## Run
```bash
npm install
npx playwright install --with-deps chromium
npx playwright test
npx playwright show-report
```

## Rules this project follows
1. Page objects never contain assertions about business rules other than small `expect...` helpers named as such.
2. Tests import `test` from `../fixtures`, never from `@playwright/test` directly.
3. No test depends on another test. Each one logs in through the `loggedIn` fixture.

Next steps (auth reuse, env config, API helpers, CI) are covered in videos 6–8. The complete Pro framework is at https://softwaretestprecision.com/templates
