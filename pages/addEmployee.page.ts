import { Page, Locator } from '@playwright/test';
import * as fs from 'fs';
 
export class AddEmployeePage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly createLoginToggle: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly statusEnabled: Locator;
  readonly statusDisabled: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
 
  constructor(page: Page) {
    this.page = page;
 
    // Employee Details
    this.firstNameInput = page.locator('input[placeholder="First Name"]');
    this.middleNameInput = page.locator('input[placeholder="Middle Name"]');
    this.lastNameInput = page.locator('input[placeholder="Last Name"]');
    this.employeeIdInput = page.locator('input[placeholder="Employee Id"], input[name="employeeId"]');
 
    // Toggle and login details
    this.createLoginToggle = page.locator('input[type="checkbox"], .oxd-switch-input, .toggle'); // adjust if needed
    this.usernameInput = page.locator('input[placeholder="Username"]');
    this.passwordInput = page.locator('input[placeholder="Password"]');
    this.confirmPasswordInput = page.locator('input[placeholder="Confirm Password"]');
    this.statusEnabled = page.locator('label:has-text("Enabled")');
    this.statusDisabled = page.locator('label:has-text("Disabled")');
 
    // Buttons
    this.saveButton = page.locator('button:has-text("Save")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
  }
 
  async fillEmployeeDetails(first: string, middle: string, last: string, empId: string) {
    await this.firstNameInput.fill(first);
    await this.middleNameInput.fill(middle);
    await this.lastNameInput.fill(last);
 
    // Employee ID field
    await this.page.getByRole('textbox').nth(4).fill(String(empId));
    // Screenshot after filling basic employee details
    await this.takeScreenshot('01-employee-details-filled.png');
  }
 
  async enableLoginDetails(username: string, password: string, status: string) {
    await this.page.locator('.oxd-switch-input').click();
    await this.page.getByRole('textbox').nth(5).fill(String(username));
    await this.page.locator('input[type="password"]').first().fill(String(password));
    await this.page.locator('input[type="password"]').nth(1).fill(String(password));
    await this.statusEnabled.click();
 
    // Screenshot after filling login details
    await this.takeScreenshot('02-login-details-filled.png');
  }
 
  async saveEmployee() {
    await this.saveButton.click();
 
    // Screenshot after clicking Save
    await this.takeScreenshot('03-after-save.png');
  }
 
  // capture screenshots
  private async takeScreenshot(fileName: string) {
    const dir = 'screenshots';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    await this.page.screenshot({ path: `${dir}/${fileName}`, fullPage: true });
  }
}