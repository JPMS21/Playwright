import { expect, test, type Page } from '@playwright/test';

async function loadCart(page: Page) {
  await page.setContent(`
    <main>
      <label for="coupon">Cupón</label>
      <input id="coupon" />
      <button id="apply-coupon">Aplicar cupón</button>
      <p id="cart-message"></p>
      <p id="cart-total">100.00</p>
    </main>
  `);

  await page.getByRole('button', { name: 'Aplicar cupón' }).evaluate((button) => {
    button.addEventListener('click', () => {
      const input = document.querySelector<HTMLInputElement>('#coupon');
      const coupon = input?.value ?? '';
      const message = document.querySelector<HTMLElement>('#cart-message');
      const total = document.querySelector<HTMLElement>('#cart-total');

      if (coupon === 'DESC10') {
        message!.textContent = '';
        total!.textContent = '90.00';
      } else if (coupon === 'VENCIDO20') {
        message!.textContent = 'Cupón expirado';
        total!.textContent = '100.00';
      } else {
        message!.textContent = 'Cupón inválido';
        total!.textContent = '100.00';
      }
    });
  });
}

test.describe('Aplicar cupón de descuento en el carrito', () => {
  test.beforeEach(async ({ page }) => {
    await loadCart(page);
  });

  test('aplica un cupón válido', async ({ page }) => {
    await page.getByLabel('Cupón').fill('DESC10');
    await page.getByRole('button', { name: 'Aplicar cupón' }).click();

    await expect(page.getByText('90.00', { exact: true })).toBeVisible();
  });

  for (const { coupon, message } of [
    { coupon: 'VENCIDO20', message: 'Cupón expirado' },
    { coupon: 'NOEXISTE', message: 'Cupón inválido' },
  ]) {
    test(`rechaza el cupón ${coupon}`, async ({ page }) => {
      await page.getByLabel('Cupón').fill(coupon);
      await page.getByRole('button', { name: 'Aplicar cupón' }).click();

      await expect(page.getByText(message, { exact: true })).toBeVisible();
      await expect(page.getByText('100.00', { exact: true })).toBeVisible();
    });
  }
});
