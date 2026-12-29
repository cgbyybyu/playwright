import { test } from '@playwright/test';
import { ProductsPage } from '../../pages/products.page';

test('C00000002 - Adding items to the shopping cart', async ({ page }) => {
  // Open the product catalog and select black heels.
  const productsPage = await new ProductsPage(page).open();
  const blackHeelsPage = await productsPage.selectItem('Black heels');

  // Choose size M and add black heels twice, checking the cart count each time.
  await blackHeelsPage.selectSize('M');
  await blackHeelsPage.addToCart(1);
  await blackHeelsPage.addToCart(2);

  // Return to the catalog, select bronze sandals, and add one pair (cart count 3).
  const catalogPage = await blackHeelsPage.goToCatalog();
  const bronzeSandalsPage = await catalogPage.selectItem('Bronze sandals');

  await bronzeSandalsPage.addToCart(3);

  // Open checkout and verify the cart quantities and total.
  const shoppingCartPage = await bronzeSandalsPage.goToCheckout();

  await shoppingCartPage.checkItem('Bronze sandals', '1');
  await shoppingCartPage.checkItem('Black heels', '2');

  await shoppingCartPage.checkTotal('Total £129.99');
});
