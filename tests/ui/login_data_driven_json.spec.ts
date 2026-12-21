
import { test, expect } from '@playwright/test';
import { getJSONData } from '../../src/utils/read_JSON_utils';

const users = getJSONData('src/data/users.json');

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
    await expect(page).toHaveURL(new RegExp(user.url));
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();

  });
}

