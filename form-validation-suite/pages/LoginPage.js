class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators - these point to elements on the login page
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton   = page.locator('#login-button');
    this.errorMessage  = page.locator('[data-test="error"]');
    this.errorIcon     = page.locator('.error_icon');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Helper: clear and re-fill just the username field
  async clearAndFillUsername(username) {
    await this.usernameInput.clear();
    await this.usernameInput.fill(username);
  }

  // Helper: clear and re-fill just the password field
  async clearAndFillPassword(password) {
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
  }
}

module.exports = { LoginPage };
