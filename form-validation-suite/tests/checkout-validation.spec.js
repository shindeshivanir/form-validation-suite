// Checkout form validation tests.
//
// These tests verify that the checkout form properly validates
// required fields and shows appropriate error messages.
// Tests also cover the happy path (valid data goes through).

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { USERS, CHECKOUT, INVALID_CHECKOUT } = require('../utils/testData');

// Helper: log in and navigate to the checkout step one page
async function goToCheckout(page) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(USERS.valid.username, USERS.valid.password);
  await expect(page).toHaveURL(/inventory\.html/);

  // Add one product to the cart so checkout is accessible
  await page.locator('.inventory_item')
    .first()
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
}

test.describe('Checkout form validation', () => {

  // Data-driven: test each invalid checkout combination
  for (const data of INVALID_CHECKOUT) {
    test(`shows an error when ${data.description}`, async ({ page }) => {
      await goToCheckout(page);

      const checkoutPage = new CheckoutPage(page);
      await checkoutPage.fillAndContinue({
        firstName: data.firstName,
        lastName: data.lastName,
        postalCode: data.postalCode,
      });

      // Should stay on step one and show an error
      await expect(page).toHaveURL(/checkout-step-one\.html/);
      await expect(checkoutPage.errorMessage).toBeVisible();
    });
  }

  test('shows "First Name is required" when first name is missing', async ({ page }) => {
    await goToCheckout(page);

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillAndContinue({
      firstName: '',
      lastName: 'Shinde',
      postalCode: '411001',
    });

    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('shows "Last Name is required" when last name is missing', async ({ page }) => {
    await goToCheckout(page);

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillAndContinue({
      firstName: 'Shivani',
      lastName: '',
      postalCode: '411001',
    });

    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('shows "Postal Code is required" when postal code is missing', async ({ page }) => {
    await goToCheckout(page);

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillAndContinue({
      firstName: 'Shivani',
      lastName: 'Shinde',
      postalCode: '',
    });

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('checkout error can be dismissed by clicking the X button', async ({ page }) => {
    await goToCheckout(page);

    const checkoutPage = new CheckoutPage(page);
    // Trigger error
    await checkoutPage.fillAndContinue({ firstName: '', lastName: '', postalCode: '' });
    await expect(checkoutPage.errorMessage).toBeVisible();

    // Dismiss it
    await page.locator('[data-test="error-button"]').click();
    await expect(checkoutPage.errorMessage).not.toBeVisible();
  });

  test('valid checkout info proceeds to step two', async ({ page }) => {
    await goToCheckout(page);

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillAndContinue(CHECKOUT.valid);

    // Valid data should move to the overview page
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.errorMessage).not.toBeVisible();
  });
});
