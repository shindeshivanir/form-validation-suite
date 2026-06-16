# Form Validation & Error Messages Test Suite

A beginner-friendly Playwright + JavaScript test suite focused on **form validation testing** — verifying that forms display the right error messages when inputs are missing or incorrect.

## What this project demonstrates

- Testing required field validation (empty fields, missing data)
- Verifying exact error message text
- Data-driven testing — one test function covering multiple input combinations
- Error dismissal (clicking the X button to close error messages)
- Happy path testing (valid data passes through successfully)
- Page Object Model (POM) for clean, reusable code

## App used

- **[SauceDemo](https://www.saucedemo.com)** – a demo e-commerce site with a login form and checkout form

## Project structure

```
.
├── .github/workflows/playwright.yml   # CI pipeline
├── pages/
│   ├── LoginPage.js                   # Login form interactions
│   └── CheckoutPage.js                # Checkout form interactions
├── tests/
│   ├── login-validation.spec.js       # Login form error scenarios
│   └── checkout-validation.spec.js    # Checkout form error scenarios
├── utils/
│   └── testData.js                    # All test data in one place
├── playwright.config.js
└── package.json
```

## Getting started

### Prerequisites
- Node.js 18+

### Installation

```bash
npm install
npx playwright install
```

### Running tests

```bash
# Run all tests
npm test

# Watch browser while running
npm run test:headed

# Step through tests interactively
npm run test:debug

# Open interactive UI mode
npm run test:ui

# View HTML report after run
npm run report
```

## Test scenarios covered

| Suite | Scenario |
|---|---|
| Login validation | Both fields empty shows error |
| Login validation | Missing password shows error |
| Login validation | Missing username shows error |
| Login validation | Wrong credentials show error |
| Login validation | Wrong password only shows error |
| Login validation | Correct error text for empty username |
| Login validation | Correct error text for empty password |
| Login validation | Correct error text for wrong credentials |
| Login validation | Locked out user sees locked out message |
| Login validation | Error dismissed by clicking X |
| Login validation | User can fix credentials and log in successfully |
| Login validation | Valid credentials log in with no errors |
| Checkout validation | Missing first name shows error |
| Checkout validation | Missing last name shows error |
| Checkout validation | Missing postal code shows error |
| Checkout validation | Correct error text for each missing field |
| Checkout validation | Error dismissed by clicking X |
| Checkout validation | Valid data proceeds to checkout step two |

## Key concept: data-driven testing

Instead of writing a separate test for every invalid input combination, we loop over an array of test data:

```javascript
const INVALID_LOGINS = [
  { username: '', password: '', description: 'both fields empty' },
  { username: 'user', password: '', description: 'missing password' },
  // ...
];

for (const loginData of INVALID_LOGINS) {
  test(`shows an error when ${loginData.description}`, async ({ page }) => {
    await loginPage.login(loginData.username, loginData.password);
    await expect(loginPage.errorMessage).toBeVisible();
  });
}
```

This keeps test code DRY (Don't Repeat Yourself) and makes it easy to add new scenarios by just adding a line to the data array.

## Tech stack

- [Playwright](https://playwright.dev/) (`@playwright/test`)
- JavaScript (Node.js)
- GitHub Actions
