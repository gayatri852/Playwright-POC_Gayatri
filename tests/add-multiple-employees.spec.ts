import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { PimPage } from '../pages/pim.page';
import { AddEmployeePage } from '../pages/addEmployee.page';
import { DashboardPage } from '../pages/dashboard.page';
import * as ExcelJS from 'exceljs';
import fs from 'fs';

test('Add multiple employees from Excel and verify workflow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pim = new PimPage(page);
  const addEmp = new AddEmployeePage(page);
  const dashboard = new DashboardPage(page);

  // Step 1: Login
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await loginPage.login('Admin', 'admin123');

  // Step 2: Load Excel file
  const workbook = new ExcelJS.Workbook();
  const excelPath = "C:\\Demo_2710\\test-data\\employees.xlsx";
  await workbook.xlsx.readFile(excelPath);
  const worksheet = workbook.getWorksheet('Employees(2)');
  
  if (!worksheet) {
    throw new Error("Worksheet 'Employees(2)' not found in Excel file");
  }

  // Step 3: Loop through employee rows
  for (let i = 2; i <= worksheet.rowCount; i++) {
    const row = worksheet.getRow(i);

    const firstName = row.getCell(1)?.value?.toString() || '';
    const middleName = row.getCell(2)?.value?.toString() || '';
    const lastName = row.getCell(3)?.value?.toString() || '';
    const employeeId = row.getCell(4)?.value?.toString() || '';
    const username = row.getCell(5)?.value?.toString() || '';
    const password = row.getCell(6)?.value?.toString() || '';
    const status = (row.getCell(7)?.value?.toString() || 'Enabled').trim(); // ✅ NEW

    console.log(`👤 Adding Employee: ${firstName} ${lastName} | Status: ${status}`);

    // Navigate to Add Employee
    await pim.navigateToAddEmployee();

    // Fill employee info
    await addEmp.fillEmployeeDetails(firstName, middleName, lastName, employeeId);

    // ✅ Create login details using status from Excel
    await addEmp.enableLoginDetails(username, password, status);

    // Save employee
    await addEmp.saveEmployee();
  }

  // Step 4: Logout
  await dashboard.logout();
});

