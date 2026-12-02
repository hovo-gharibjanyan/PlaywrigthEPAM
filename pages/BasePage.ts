import { type Locator, type Page } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;
  readonly signInLink: Locator;
  readonly cartQuantity: Locator;
  readonly homeLink: Locator;

  protected constructor(page: Page) {
    this.page = page;
    this.signInLink = page.getByTestId('nav-sign-in');
    this.cartQuantity = page.getByTestId('cart-quantity');
    this.homeLink = page.getByTestId('nav-home');
  }

  /** In-app (SPA) navigation to the products page, without a full page reload. */
  async goHome(): Promise<void> {
    await this.homeLink.click();
  }
}
