import { type Locator, type Page } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;
  readonly signInLink: Locator;
  readonly cartQuantity: Locator;

  protected constructor(page: Page) {
    this.page = page;
    this.signInLink = page.getByTestId('nav-sign-in');
    this.cartQuantity = page.getByTestId('cart-quantity');
  }
}
