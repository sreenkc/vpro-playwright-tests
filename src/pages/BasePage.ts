import { Locator, Page, expect } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  protected link(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true }).first();
  }

  protected button(name: string): Locator {
    return this.page.getByRole('button', { name, exact: true }).first();
  }

  async expectUrlPath(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path.replace('/', '\\/')}.*$`));
  }

  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }
}
