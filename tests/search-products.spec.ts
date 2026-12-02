import { test, expect } from './fixtures';
import { SEARCH_EXAMPLES } from '../test-data/testData';

/**
 * Feature: Practice Software Testing core functionality
 * Rule: Guest functionality on the products page
 * Scenario Outline: Search for products by keyword
 */
test.describe('Guest functionality on the products page - Search for products by keyword', () => {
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

  for (const searchTerm of SEARCH_EXAMPLES) {
    test(`Search for products by keyword: "${searchTerm}"`, { tag: ['@products', '@search'] }, async ({
      productsPage,
    }) => {
      await test.step('Given the search field is available', async () => {
        await expect(productsPage.searchInput).toBeVisible();
        await expect(productsPage.searchInput).toBeEditable();
      });

      await test.step(`When the user searches for "${searchTerm}"`, async () => {
        await productsPage.search(searchTerm);
      });

      await test.step(`Then only products containing "${searchTerm}" in their names should be displayed`, async () => {
        const names = await productsPage.getProductNames();
        expect(names.length, 'at least one product should be found').toBeGreaterThan(0);
        for (const name of names) {
          expect(name.toLowerCase(), `"${name}" should contain "${searchTerm}"`).toContain(searchTerm.toLowerCase());
        }
      });

      await test.step('And the search results should be displayed', async () => {
        await expect(productsPage.searchCaption).toHaveText(`Searched for: ${searchTerm}`);
        await expect(productsPage.noResults).toBeHidden();
      });
    });
  }
});
