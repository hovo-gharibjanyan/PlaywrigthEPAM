import { test, expect } from './fixtures';
import { ADD_TO_BASKET_EXAMPLES, FILLER_PRODUCT } from '../test-data/products';
import type { ProductsPage } from '../pages/ProductsPage';
import type { ProductDetailsPage } from '../pages/ProductDetailsPage';

/**
 * Navigates to a product inside the SPA (Home -> product card) instead of `page.goto`,
 * so the basket state is kept and the site's bot protection is not triggered by repeated reloads.
 */
async function navigateToProduct(
  productsPage: ProductsPage,
  productDetailsPage: ProductDetailsPage,
  productName: string,
): Promise<void> {
  await productsPage.goHome();
  await productsPage.waitForProducts();
  await productsPage.openProduct(productName);
  await productDetailsPage.waitForLoaded();
  await expect(productDetailsPage.productName).toHaveText(productName);
}

/**
 * Feature: Practice Software Testing core functionality
 * Rule: Guest functionality on a product details page
 * Scenario Outline: Add a product to the basket
 */
test.describe('Guest functionality on a product details page - Add a product to the basket', () => {
  for (const { initialCount, product, expectedCount } of ADD_TO_BASKET_EXAMPLES) {
    test(`Add "${product.name}" to a basket with ${initialCount} product(s)`, { tag: ['@basket'] }, async ({
      productsPage,
      productDetailsPage,
    }) => {
      await test.step('Background: Given the user is not signed in', async () => {
        await productsPage.page.context().clearCookies();
        await productsPage.open();
        await expect(productsPage.signInLink).toBeVisible();
      });

      await test.step('Background: And the user is on a product details page', async () => {
        await productsPage.openProduct(product.name);
        await productDetailsPage.waitForLoaded();
      });

      await test.step(`Given the basket contains ${initialCount} products`, async () => {
        if (initialCount === 0) {
          await expect(productDetailsPage.cartQuantity).toBeHidden();
          return;
        }
        await navigateToProduct(productsPage, productDetailsPage, FILLER_PRODUCT.name);
        await productDetailsPage.setQuantity(initialCount);
        await productDetailsPage.addToCart();
        await expect(productDetailsPage.cartQuantity).toHaveText(String(initialCount));
      });

      await test.step(`And the current product is "${product.name}"`, async () => {
        await navigateToProduct(productsPage, productDetailsPage, product.name);
      });

      await test.step('When the user adds the product to the basket', async () => {
        await productDetailsPage.addToCart();
      });

      await test.step(`Then the basket should contain ${expectedCount} products`, async () => {
        await expect(productDetailsPage.cartQuantity).toBeVisible();
      });

      await test.step(`And the basket counter should display "${expectedCount}"`, async () => {
        await expect(productDetailsPage.cartQuantity).toHaveText(String(expectedCount));
      });
    });
  }
});
