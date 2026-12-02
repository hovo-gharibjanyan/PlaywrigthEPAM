import { test, expect } from './fixtures';
import { VIEW_PRODUCT_EXAMPLES } from '../test-data/testData';

/**
 * Feature: Practice Software Testing core functionality
 * Rule: Guest functionality on the products page
 * Scenario Outline: View product details
 */
test.describe('Guest functionality on the products page - View product details', () => {
  test.beforeEach(async ({ productsPage }) => {
    await test.step('Given the user is not signed in', async () => {
      await productsPage.page.context().clearCookies();
      await productsPage.open();
      await expect(productsPage.signInLink).toBeVisible();
    });
    await test.step('And the user is on the products page', async () => {
      await expect(productsPage.productCards.first()).toBeVisible();
    });
  });

  for (const product of VIEW_PRODUCT_EXAMPLES) {
    test(`View product details: ${product.name}`, { tag: ['@products', '@smoke'] }, async ({
      productsPage,
      productDetailsPage,
    }) => {
      await test.step(`Given the "${product.name}" product is available in the product catalog`, async () => {
        await expect(productsPage.productNames.getByText(product.name, { exact: true })).toBeVisible();
      });

      await test.step(`When the user opens the "${product.name}" product`, async () => {
        await productsPage.openProduct(product.name);
      });

      await test.step('Then the product details page should be displayed', async () => {
        await productDetailsPage.waitForLoaded();
        // IDs are regenerated when the demo DB is reset, so only the URL format is checked.
        await expect(productDetailsPage.page).toHaveURL(/\/product\/[A-Z0-9]{26}$/);
      });

      await test.step(`And the product name should be "${product.name}"`, async () => {
        await expect(productDetailsPage.productName).toHaveText(product.name);
      });

      await test.step(`And the product price should be "${product.price}"`, async () => {
        await expect(productDetailsPage.unitPrice).toHaveText(product.price.replace('$', ''));
      });

      await test.step(`And the product category should be "${product.category}"`, async () => {
        await expect(productDetailsPage.categoryBadge).toHaveText(product.category);
      });

      await test.step(`And the product brand should be "${product.brand}"`, async () => {
        await expect(productDetailsPage.brandBadge).toHaveText(product.brand);
      });
    });
  }
});
