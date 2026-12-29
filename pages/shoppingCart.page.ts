import { expect, type Locator, type Page } from '@playwright/test';

export class ShoppingCartPage {
  private readonly cartForm: Locator;

  constructor(page: Page) {
    this.cartForm = page.locator('#cart form[action="/cart"]');
  }

  async checkItem(name: string, expectedQuantity: string): Promise<void> {
    const item = this.cartForm
      .locator('.row')
      .filter({ hasText: name });

    await expect(item.getByRole('img', { name })).toBeVisible();
    await expect(item.locator('input[type="text"]')).toHaveValue(
      expectedQuantity,
    );
  }

  async checkTotal(expectedText: string): Promise<void> {
    await expect(
      this.cartForm.getByRole('heading', {
        name: expectedText,
        exact: true,
      }),
    ).toHaveText(expectedText);
  }
}
