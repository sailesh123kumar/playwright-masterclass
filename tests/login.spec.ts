
import { test, expect } from '@playwright/test';

//parallel execution of tests   
//assertions are used to validate the expected results of the tests
//browser,context,page are the three main objects used in playwright tests


test('verify if FD is able to login', async ({ page }) => {

  await page.goto('http://phoenix.techwithjatin.com/sign-in');

   await page.getByRole('textbox', { name: 'Username' }).clear();
  await page.getByRole('textbox', { name: 'Username' }).fill('iamfd');

  await page.getByRole('textbox', { name: 'Password' }).clear();
  await page.getByRole('textbox', { name: 'Password' }).fill('password');

  await page.getByRole('button', { name: 'Sign in' }).click();

  //assertions
  await expect(page).toHaveURL(/frontdesk\/dashboard/);
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();

});