import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { StudentPage } from '../src/pages/StudentPage';
import { ProfilePage } from '../src/pages/ProfilePage';
import { getCredentials, invalidCredentials } from '../src/utils/testData';
import { getActiveEnvironment } from '../src/utils/environment';

const protectedPaths = ['/student', '/student/tutorials', '/student/progress', '/student/profile'];

test.describe('First ten manual test cases', () => {
  test('TC-DEV-001: Verify default environment configuration', async ({ page }) => {
    const environment = getActiveEnvironment();
    expect(environment.name).toBe('dev');
    expect(environment.baseUrl).toBe('https://vproskills.com');

    await page.goto('/');
    await expect(page).toHaveURL(/https:\/\/vproskills\.com\/?.*$/);
    await expect(page).toHaveTitle(/VPRO Skills/i);
  });

  test('TC-AUTH-001: Login with valid student credentials', async ({ page }) => {
    const credentials = getCredentials();
    const login = new LoginPage(page);

    await login.loginSuccessful(credentials.username, credentials.password);
    await expect(page).toHaveURL(/\/student$/);
    await new StudentPage(page).expectGreeting();
  });

  test('TC-AUTH-002: Reject invalid password', async ({ page }) => {
    const credentials = getCredentials();
    const login = new LoginPage(page);

    await login.login(credentials.username, invalidCredentials.password);
    await login.expectInvalidLogin();
  });

  test('TC-AUTH-003: Reject invalid username/mobile', async ({ page }) => {
    const login = new LoginPage(page);

    await login.login(invalidCredentials.username, invalidCredentials.password);
    await login.expectInvalidLogin();
  });

  test('TC-AUTH-004: Validate required login fields', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();

    await login.submit();

    await expect(login.identifier).toHaveJSProperty('required', true);
    await expect(login.password).toHaveJSProperty('required', true);
    await login.expectLoginPage();
  });

  test('TC-AUTH-005: Show password control', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();

    await login.password.fill('TestPassword');
    await login.togglePasswordVisibility();
    await expect(login.password).toHaveAttribute('type', 'text');

    await login.togglePasswordVisibility();
    await expect(login.password).toHaveAttribute('type', 'password');
  });

  test('TC-AUTH-006: Logout from profile', async ({ page }) => {
    const credentials = getCredentials();
    const login = new LoginPage(page);
    const profile = new ProfilePage(page);

    await login.loginSuccessful(credentials.username, credentials.password);
    await profile.logout();

    await expect(page).toHaveURL(/\/login$|https:\/\/vproskills\.com\/$/);
  });

  test('TC-AUTH-007: Direct protected-page access after logout', async ({ page }) => {
    const credentials = getCredentials();
    const login = new LoginPage(page);
    const profile = new ProfilePage(page);

    await login.loginSuccessful(credentials.username, credentials.password);
    await profile.logout();

    for (const path of protectedPaths) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login(?:\?.*)?$|\/student\/?.*$/);
      await expect(page.locator('body')).not.toContainText('Good afternoon');
    }
  });

  test('TC-NAV-001: Verify student navigation', async ({ page }) => {
    const credentials = getCredentials();
    const login = new LoginPage(page);
    const student = new StudentPage(page);

    await login.loginSuccessful(credentials.username, credentials.password);
    await student.openTutorials();
    await expect(page).toHaveURL(/\/student\/tutorials$/);

    await student.openProgress();
    await expect(page).toHaveURL(/\/student\/progress$/);

    await student.openProfile();
    await expect(page).toHaveURL(/\/student\/profile$/);

    await student.openHome();
    await expect(page).toHaveURL(/\/student$/);
  });

  test('TC-HOME-001: Verify student dashboard details', async ({ page }) => {
    const credentials = getCredentials();
    const login = new LoginPage(page);
    const student = new StudentPage(page);

    await login.loginSuccessful(credentials.username, credentials.password);
    await student.expectDashboard();
    await student.expectGreeting();
    await student.expectCourseDetails();
  });
});
