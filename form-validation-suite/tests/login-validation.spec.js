// Login form validation tests.
//
// These tests cover all the ways the login form can show errors:
// - Empty fields
// - Wrong credentials
// - Locked out account
// - Error message dismissal
//
// This is beginner-friendly: each test is self-contained and clearly
// named so you can understand exactly what scenario is being tested.

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { USERS, INVALID_LOGINS } = require('../utils/testData');

test.describe('Login form validation', () => {

  // Run a test for each invalid login combination defined in testData.js.
  // This is called "data-driven testing" - one test function, multiple data sets.
  for (const loginData of INVALID_LOGINS) {
    test(`shows an error when ${loginData.description}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();

      await loginPage.login(loginData.username, loginData.password);

      // Error message should appear
      await expect(loginPage.errorMessage).toBeVisible();

      // Error icons should appear on the input fields
      await expect(loginPage.errorIcon.first()).toBeVisible();
    });
  }

  test('shows correct error text when username is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', 'secret_sauce');

    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('shows correct error text when password is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', '');

    await expect(loginPage.errorMessage).toContainText('Password is required');
  });

  test('shows correct error text for wrong credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrong_user', 'wrong_pass');

    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('shows locked out error for locked_out_user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.locked.username, USERS.locked.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('error message can be dismissed by clicking the X button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Trigger the error first
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toBeVisible();

    // Click the close (X) button on the error
    await page.locator('[data-test="error-button"]').click();

    // Error should now be gone
    await expect(loginPage.errorMessage).not.toBeVisible();
  });

  test('error clears and user can log in successfully after fixing credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // First attempt - wrong credentials
    await loginPage.login('wrong_user', 'wrong_pass');
    await expect(loginPage.errorMessage).toBeVisible();

    // Fix credentials and try again
    await loginPage.clearAndFillUsername(USERS.valid.username);
    await loginPage.clearAndFillPassword(USERS.valid.password);
    await loginPage.loginButton.click();

    // Should now be logged in
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('valid credentials log in successfully with no errors', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.valid.username, USERS.valid.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(loginPage.errorMessage).not.toBeVisible();
  });
});
