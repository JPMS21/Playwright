import { test, expect } from '../fixtures/test';

test('valid user can log in', async ({ loginPage, page }) => {
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

test('invalid password shows an error', async ({ loginPage }) => {
  await loginPage.login('standard_user', 'wrong');
  await expect(loginPage.errorMessage).toContainText('do not match');
});