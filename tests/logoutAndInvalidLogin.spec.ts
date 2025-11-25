import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';

test('Logout and try invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  // Step 1: Login with valid credentials
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');

  // Step 2: Wait for dashboard to load
  await page.waitForSelector('.oxd-topbar-header-breadcrumb');

  // Step 3: Logout
  await dashboard.logout();

  // Step 4: Verify redirected to login page
  await page.waitForURL('**/auth/login');

  // Step 5: Attempt invalid login
  await loginPage.login('InvalidUser', 'WrongPassword');

  // Step 6: Verify error message appears
  await loginPage.expectInvalidLoginMessage();

  // Optional: Take screenshot
  await page.screenshot({ path: 'screenshots/04-invalid-login.png', fullPage: true });
});
