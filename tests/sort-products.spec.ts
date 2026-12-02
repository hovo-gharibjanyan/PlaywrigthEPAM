import { test, expect } from './fixtures';
import { SORT_EXAMPLES, type SortOrder } from '../test-data/products';
import { sortedNumbers, sortedStrings } from '../utils/sorting';
import type { ProductsPage } from '../pages/ProductsPage';

/** Asserts that the products currently shown are ordered as described by `expectedOrder`. */
async function expectProductsInOrder(productsPage: ProductsPage, expectedOrder: SortOrder): Promise<void> {
  const [direction, ...field] = expectedOrder.split(' ');
  const dir = direction === 'ascending' ? 'asc' : 'desc';

  switch (field.join(' ')) {
    case 'name': {
      const names = await productsPage.getProductNames();
      expect(names.length).toBeGreaterThan(1);
      expect(names).toEqual(sortedStrings(names, dir));
      break;
    }
    case 'price': {
      const prices = await productsPage.getProductPrices();
      expect(prices.length).toBeGreaterThan(1);
      expect(prices).toEqual(sortedNumbers(prices, dir));
      break;
    }
    case 'CO₂ rating': {
      const ratings = await productsPage.getCo2Ratings();
      expect(ratings.length).toBeGreaterThan(1);
      expect(ratings.every((r) => /^[A-E]$/.test(r)), `ratings: ${ratings.join(',')}`).toBe(true);
      expect(ratings).toEqual(sortedStrings(ratings, dir));
      break;
    }
    default:
      throw new Error(`Unknown expected order: ${expectedOrder}`);
  }
}

/**
 * Feature: Practice Software Testing core functionality
 * Rule: Guest functionality on the products page
 * Scenario Outline: Sort products
 */
test.describe('Guest functionality on the products page - Sort products', () => {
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

  for (const { sortOption, expectedOrder } of SORT_EXAMPLES) {
    test(`Sort products: ${sortOption}`, { tag: ['@products', '@sort'] }, async ({ productsPage }) => {
      await test.step('Given no sort option is selected', async () => {
        await expect(productsPage.sortSelect).toHaveValue('');
      });

      await test.step(`When the user selects "${sortOption}"`, async () => {
        await productsPage.selectSortOption(sortOption);
      });

      await test.step(`Then "${sortOption}" should be displayed as the selected sort option`, async () => {
        expect(await productsPage.selectedSortLabel()).toBe(sortOption);
      });

      await test.step(`And the products should be displayed in "${expectedOrder}" order`, async () => {
        // Results are re-rendered asynchronously, so retry the assertion until it is stable.
        await expect(async () => {
          await expectProductsInOrder(productsPage, expectedOrder);
        }).toPass({ timeout: 10_000 });
      });
    });
  }
});
