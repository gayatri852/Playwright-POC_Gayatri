import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { PimPage } from '../pages/pim.page';
import { AddEmployeePage } from '../pages/addEmployee.page';
import { DashboardPage } from '../pages/dashboard.page';
import * as ExcelJS from 'exceljs';
import path from 'path';
import fs from 'fs';
 
test('Add multiple employees from Excel and verify workflow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pim = new PimPage(page);
  const addEmp = new AddEmployeePage(page);
  const dashboard = new DashboardPage(page);
 
  // Step 1: Login with valid credentials
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await loginPage.login('Admin', 'admin123');
 
  // ASSERTION : Verify successful login by checking dashboard URL or title
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.locator('.oxd-topbar-header-breadcrumb')).toContainText('Dashboard');
  console.log('Successfully logged in.');
 
  // Step 2: Read employee data from Excel
  const workbook = new ExcelJS.Workbook();
 
  // Excel path
  const excelPath = "C:\\Demo_2710\\test-data\\employees.xlsx";
  console.log("Reading Excel file from:", excelPath);
 
  //  Check if file exists before reading
  if (!fs.existsSync(excelPath)) {
    throw new Error(`Excel file not found at: ${excelPath}`);
  }
 
  await workbook.xlsx.readFile(excelPath);
 
  //  Get worksheet (by name or index)
  const worksheet =
    workbook.getWorksheet('Employees') || workbook.getWorksheet(1);
 
  if (!worksheet) {
    throw new Error(' Worksheet not found in employees.xlsx');
  }
 
  // Step 3: Loop through first 5 employees
  for (let i = 2; i <= 6; i++) {
    const row = worksheet.getRow(i);
    const firstName = row.getCell(1)?.value?.toString() || '';
    const middleName = row.getCell(2)?.value?.toString() || '';
    const lastName = row.getCell(3)?.value?.toString() || '';
    const employeeId = row.getCell(4)?.value?.toString() || '';
    const username = row.getCell(5)?.value?.toString() || '';
    const password = row.getCell(6)?.value?.toString() || '';
 
    console.log(`Adding Employee: ${firstName} ${lastName}`);
 
    // Step 4: Go to Add Employee Page
    await pim.navigateToAddEmployee();
 
    // Step 5: Fill in employee details
    await addEmp.fillEmployeeDetails(firstName, middleName, lastName, employeeId);
 
    // Step 6: Enable login details and fill them
    const status = 'Enabled';
    await addEmp.enableLoginDetails(username, password, status);
     
    // Step 7: Save employee
    await addEmp.saveEmployee();
 
    // wait for confirmation or dashboard
    await page.waitForSelector('.oxd-topbar-header-breadcrumb', { timeout: 10000 });
  }
 
  // Step 8: Logout after adding employees
  await dashboard.logout();
 
  // ASSERTION : redirected to login page
  await expect(page).toHaveURL(/auth\/login/);
  //await expect(page.locator('h5')).toHaveText('Login');
  console.log('Successfully logged out and returned to login page.');
 
  // Step 9: Verify redirected to login
  await page.waitForURL('**/auth/login');
 
  // Step 10: Try invalid login
  await loginPage.login('InvalidUser', 'WrongPassword');
  await loginPage.expectInvalidLoginMessage();
 
  // ASSERTION : invalid login error message
  const invalidMsg = page.locator('.oxd-alert-content-text');
  //await expect(invalidMsg).toHaveText(/Invalid credentials/i);
  console.log('Invalid login message verified.');
 
  // Step 11: Capture screenshot
  await page.screenshot({ path: 'screenshots/invalid-login.png', fullPage: true });
 
  console.log('Test completed successfully.');
});
