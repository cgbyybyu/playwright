import { expect, type Locator, type Page } from '@playwright/test';
import { ProductsPage } from './products.page';
import { ShoppingCartPage } from './shoppingCart.page';

export class ProductPage {
  private readonly page: Page;
  private readonly sizeSelect: Locator;
  private readonly addToCartButton: Locator;
  private readonly catalogLink: Locator;
  private readonly checkOutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sizeSelect = page.getByLabel('Size');
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    this.catalogLink = page.getByRole('link', { name: 'Catalog' });
    this.checkOutLink = page.getByRole('link', { name: 'Check Out' });
  }

  async selectSize(size: string): Promise<void> {
    await this.sizeSelect.selectOption(size);
  }

  async addToCart(expectedCartCount: number): Promise<void> {
    await this.addToCartButton.click();
    await expect(
      this.page.getByRole('link', { name: /My Cart/ }),
    ).toContainText(`(${expectedCartCount})`);
  }

  async goToCatalog(): Promise<ProductsPage> {
    await this.catalogLink.click();
    return new ProductsPage(this.page);
  }

  async goToCheckout(): Promise<ShoppingCartPage> {
    await Promise.all([
      this.page.waitForURL(/\/cart$/),
      this.checkOutLink.click(),
    ]);
    return new ShoppingCartPage(this.page);
  }
}
