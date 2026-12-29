import { type Locator, type Page } from '@playwright/test';
import { ProductPage } from './product.page';

export class ProductsPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<this> {
    await this.page.goto(
      'https://sauce-demo.myshopify.com/collections/all',
    );
    return this;
  }

  async selectItem(itemName: string): Promise<ProductPage> {
    const itemLink: Locator = this.page.getByRole('link', {
      name: itemName,
    });
    await itemLink.click();
    return new ProductPage(this.page);
  }
}
