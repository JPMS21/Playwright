import { test, expect } from '../fixtures/practica';

test('user is able to Log in', async ({ loginPage, page }) => {
  await loginPage.login(process.env.User!, process.env.pass!);
  await expect(page).toHaveURL(/secure/);
});

test('Incorrect Password', async ({ loginPage, page }) => {
    await loginPage.login(process.env.User!, "Incorrect Password");
    await expect(page.getByText('Your password is invalid!')).toBeVisible();
});