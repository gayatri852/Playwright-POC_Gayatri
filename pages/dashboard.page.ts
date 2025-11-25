import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly userDropdown: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // OrangeHRM top-right user menu
    this.userDropdown = page.locator('.oxd-userdropdown-name');
    this.logoutButton = page.locator('a:has-text("Logout")');
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutButton.click();
  }
}
