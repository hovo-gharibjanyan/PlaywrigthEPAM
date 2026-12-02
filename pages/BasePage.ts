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

  /**
   * Browser "Back" button. The app is an SPA, so this returns to the previous view
   * without a full page reload (unlike the "Home" link, which reloads the document).
   */
  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}
