import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly identifier: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly passwordVisibilityButton: Locator;

  constructor(page: Page) {
    super(page);
    this.identifier = page.locator('#identifier');
    this.password = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.passwordVisibilityButton = page.locator('#password + button');
  }

  async open(): Promise<void> {
    await this.navigate('/login');
  }

  async fillCredentials(username: string, password: string): Promise<void> {
    await this.identifier.fill(username);
    await this.identifier.press('Tab');
    await this.password.fill(password);
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.open();
    await this.fillCredentials(username, password);
    await this.submit();
  }

  async loginSuccessful(username: string, password: string): Promise<void> {
    await this.login(username, password);
    await expect(this.page).toHaveURL(/\/student(?:\/|$)/, { timeout: 10_000 });
  }

  async expectLoginPage(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.passwordVisibilityButton.click();
  }

  async expectInvalidLogin(): Promise<void> {
    await expect(this.page).not.toHaveURL(/\/student(?:\/|$)/);
  }
}
