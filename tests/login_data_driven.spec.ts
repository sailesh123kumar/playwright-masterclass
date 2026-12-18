
import { test, expect } from '@playwright/test';

//parallel execution of tests   
//assertions are used to validate the expected results of the tests
//browser,context,page are the three main objects used in playwright tests


const users = [
  { role: 'FD', username: 'iamfd', password: 'password', url: /frontdesk\/dashboard/ },
  { role: 'SUP', username: 'iamsup', password: 'password', url: /supervisor\/dashboard/ },
  { role: 'QC', username: 'iamqc', password: 'password', url: /qc\/dashboard/ },
  { role: 'ENG', username: 'iameng', password: 'password', url: /engineer\/dashboard/ }];


for (const user of users) {
  console.log(`Running test for ${user.role}`);

  test(`verify if ${user.role} is able to login`, async ({ page }) => {

    await page.goto('http://phoenix.techwithjatin.com/sign-in');

    await page.getByRole('textbox', { name: 'Username' }).clear();
    await page.getByRole('textbox', { name: 'Username' }).fill(user.username);

    await page.getByRole('textbox', { name: 'Password' }).clear();
    await page.getByRole('textbox', { name: 'Password' }).fill(user.password);

    await page.getByRole('button', { name: 'Sign in' }).click();

    //assertions
    await expect(page).toHaveURL(user.url);
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();

  });
}

