import { Page, Locator } from '@playwright/test';

export class PimPage {
  readonly page: Page;
  readonly pimTab: Locator;
  readonly addEmployeeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pimTab = page.locator('a:has-text("PIM")');
    this.addEmployeeButton = page.locator('a:has-text("Add Employee")');
  }

  async navigateToAddEmployee() {
    await this.pimTab.click();
    await this.addEmployeeButton.click();
  }
}

