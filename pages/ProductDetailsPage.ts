import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  readonly productName: Locator;
  readonly unitPrice: Locator;
  readonly categoryBadge: Locator;
  readonly brandBadge: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly toast: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('h1[data-test="product-name"]');
    this.unitPrice = page.getByTestId('unit-price');
    this.categoryBadge = page.getByLabel('category', { exact: true });
    this.brandBadge = page.getByLabel('brand', { exact: true });
    this.quantityInput = page.getByTestId('quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.toast = page.getByRole('alert');
  }

  async open(productId: string): Promise<void> {
    await this.page.goto(`/product/${productId}`);
    await this.waitForLoaded();
  }

  async waitForLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/product\/[A-Z0-9]+/);
    await expect(this.productName).toBeVisible();
    await expect(this.addToCartButton).toBeEnabled();
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
    await expect(this.toast.filter({ hasText: 'Product added to shopping cart.' })).toBeVisible();
  }
}
