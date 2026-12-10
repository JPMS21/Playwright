import { test as base, expect } from '@playwright/test';
import { PracticaLoginPage } from '../pages/practica-login.page';

export const test = base.extend<{ loginPage: PracticaLoginPage }>({
  loginPage: async ({ page }, use) => {
    const loginPage = new PracticaLoginPage(page);
    await loginPage.goTo();
    await use(loginPage);
  },
});

export { expect };