import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchSubmit: Locator;
  readonly searchCaption: Locator;
  readonly sortSelect: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly noResults: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByTestId('search-query');
    this.searchSubmit = page.getByTestId('search-submit');
    this.searchCaption = page.getByTestId('search-caption');
    this.sortSelect = page.getByTestId('sort');
    this.productCards = page.locator('a.card[data-test^="product-"]');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.noResults = page.getByTestId('no-results');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.waitForProducts();
  }

  async waitForProducts(): Promise<void> {
    await expect(this.productNames.first()).toBeVisible();
  }

  /**
   * Waits for the products API call triggered by `action` to finish.
   * Note: the app uses the HTTP `QUERY` method for listing, so only the path is matched.
   */
  private async runAndWaitForProducts(action: () => Promise<void>): Promise<void> {
    const response = this.page.waitForResponse(
      (res) =>
        res.url().startsWith('https://api.practicesoftwaretesting.com/') &&
        /^\/products(\/search)?$/.test(new URL(res.url()).pathname) &&
        res.ok(),
    );
    await action();
    await response;
    await this.waitForProducts();
  }

  async openProduct(name: string): Promise<void> {
    await this.productNames.getByText(name, { exact: true }).click();
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.runAndWaitForProducts(() => this.searchSubmit.click());
  }

  async selectSortOption(label: string): Promise<void> {
    await this.runAndWaitForProducts(async () => {
      await this.sortSelect.selectOption({ label });
    });
  }

  async selectedSortLabel(): Promise<string> {
    return (await this.sortSelect.locator('option:checked').innerText()).trim();
  }

  async getProductNames(): Promise<string[]> {
    return (await this.productNames.allInnerTexts()).map((n) => n.trim());
  }

  async getProductPrices(): Promise<number[]> {
    const prices = await this.productPrices.allInnerTexts();
    return prices.map((p) => Number(p.replace(/[^0-9.]/g, '')));
  }

  /** Returns the active CO₂ rating letter (A–E) of every product card on the page. */
  async getCo2Ratings(): Promise<string[]> {
    return this.productCards.evaluateAll((cards) =>
      cards.map((card) => card.querySelector('.co2-letter.active')?.textContent?.trim() ?? ''),
    );
  }
}
