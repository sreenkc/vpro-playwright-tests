import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProfilePage extends BasePage {
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.logoutButton = page.getByRole('button', { name: 'Logout', exact: true });
  }

  async open(): Promise<void> {
    await this.navigate('/student/profile');
    await this.page.waitForURL(/\/student\/profile$|\/login$/, { timeout: 10_000 });
  }

  async logout(): Promise<void> {
    await this.open();
    await this.logoutButton.click();
  }

  async expectProfile(email: string): Promise<void> {
    await expect(this.page).toHaveURL(/\/student\/profile$/);
    await expect(this.page.getByText(email, { exact: true })).toBeVisible();
  }
}
