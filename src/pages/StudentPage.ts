import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class StudentPage extends BasePage {
  readonly homeLink: Locator;
  readonly tutorialsLink: Locator;
  readonly progressLink: Locator;
  readonly profileLink: Locator;

  constructor(page: Page) {
    super(page);
    this.homeLink = page.getByRole('link', { name: 'Home', exact: true }).first();
    this.tutorialsLink = page.getByRole('link', { name: 'Tutorials', exact: true }).first();
    this.progressLink = page.getByRole('link', { name: 'Progress', exact: true }).first();
    this.profileLink = page.getByRole('link', { name: 'Profile', exact: true }).first();
  }

  async openDashboard(): Promise<void> {
    await this.navigate('/student');
  }

  async openTutorials(): Promise<void> {
    await this.tutorialsLink.click();
  }

  async openProgress(): Promise<void> {
    await this.progressLink.click();
  }

  async openProfile(): Promise<void> {
    await this.profileLink.click();
  }

  async openHome(): Promise<void> {
    await this.homeLink.click();
  }

  async expectDashboard(): Promise<void> {
    await expectUrl(this.page, /\/student$/);
  }

  async expectCourseDetails(): Promise<void> {
    await expect(this.page.getByText('Forward Deployed Engineer', { exact: true }).first()).toBeVisible();
    await expect(this.page.getByText('01-FDE-OCT-2026', { exact: true }).first()).toBeVisible();
    await expect(this.page.getByText(/Mon-Fri, 08:00AM - 10\.00AM \(IST\)/).first()).toBeVisible();
  }

  async expectGreeting(): Promise<void> {
    await expect(this.page.getByRole('heading', { level: 1 })).toContainText('Good');
  }
}

async function expectUrl(page: Page, pattern: RegExp): Promise<void> {
  await expect(page).toHaveURL(pattern);
}
