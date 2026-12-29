import { expect, type Locator, type Page } from '@playwright/test';
import { ProductsPage } from './products.page';
import { ShoppingCartPage } from './shoppingCart.page';

export class ProductPage {
  private readonly page: Page;
  private readonly sizeSelect: Locator;
  private readonly addToCartButton: Locator;
  private readonly catalogLink: Locator;
  private readonly checkOutLink: Locator;
  private readonly cartLink: Locator;
  private readonly menuLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sizeSelect = page.getByLabel('Size');
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    this.catalogLink = page.getByRole('link', { name: 'Catalog' });
    this.checkOutLink = page.getByRole('link', { name: 'Check Out' });
    this.cartLink = page.getByRole('link', { name: /My Cart/ });
    this.menuLink = page.getByRole('link', { name: 'Menu' });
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
    await this.openMenuIfLinkHidden(this.catalogLink);
    await this.catalogLink.click();
    return new ProductsPage(this.page);
  }

  async goToCheckout(): Promise<ShoppingCartPage> {
    const checkoutLink = (await this.checkOutLink.isVisible())
      ? this.checkOutLink
      : this.cartLink;

    await Promise.all([
      this.page.waitForURL(/\/cart$/),
      checkoutLink.click(),
    ]);
    return new ShoppingCartPage(this.page);
  }

  private async openMenuIfLinkHidden(link: Locator): Promise<void> {
    if (!(await link.isVisible())) {
      await this.menuLink.click();
    }
  }
}
