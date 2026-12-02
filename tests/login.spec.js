const { test, expect } = require('@playwright/test');
const path = require('path');
 // Build the absolute path to login.html
const filePath = path.resolve(__dirname, '../login.html');

test('displays the Login Form heading', async ({ page }) => {
 
  // Open the local file in the browser
  await page.goto(`file://${filePath}`);

  // Find the heading by its role and check that it is visible
  const heading = page.getByRole('heading', { name: 'Login Form' });
  await expect(heading).toBeVisible();
});

test('shows validation error when password is less than 8 characters', async ({ page }) => {
  // 1. Open the page
  await page.goto(`file://${filePath}`);

  // 2. Fill the email and password fields
  await page.getByLabel('Enter your email').fill('user@example.com');
  await page.getByLabel('Enter your password').fill('12345');

  // 3. Click the Submit button
  await page.getByRole('button', { name: 'Submit' }).click();

  // 4. Check that the 8-character minimum error message is visible
  const errorMessage = page.getByRole('alert');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText(/8 characters/i);
});
