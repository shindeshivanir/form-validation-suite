class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput  = page.locator('[data-test="lastName"]');
    this.postalInput    = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.errorMessage   = page.locator('[data-test="error"]');
    this.errorIcon      = page.locator('.error_icon');
  }

  /**
   * Fill checkout form fields and click continue
   * @param {{ firstName: string, lastName: string, postalCode: string }} info
   */
  async fillAndContinue(info) {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalInput.fill(info.postalCode);
    await this.continueButton.click();
  }
}

module.exports = { CheckoutPage };
