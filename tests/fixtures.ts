import { test as base, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

type Pages = {
  productsPage: ProductsPage;
  productDetailsPage: ProductDetailsPage;
};

export const test = base.extend<Pages>({
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },
});

export { expect };
