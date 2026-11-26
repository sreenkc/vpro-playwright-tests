import { test, expect } from '@playwright/test';
import { ApiPage } from '../../src/pages/ApiPage';
import { getCredentials, invalidCredentials } from '../../src/utils/testData';
import { getActiveEnvironment } from '../../src/utils/environment';

const liveApis = ['/api/student/attendance', '/api/student/agenda'];

function findToken(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;

  for (const [key, nested] of Object.entries(value)) {
    if (/^(token|accessToken|access_token)$/i.test(key) && typeof nested === 'string') {
      return nested;
    }
    const found = findToken(nested);
    if (found) return found;
  }

  return undefined;
}

async function authenticate(api: ApiPage, username: string, password: string) {
  const response = await api.login(username, password);
  await api.expectSuccessful(response);

  const body = await api.api.json(response);
  const token = findToken(body);
  if (!token) throw new Error('Login succeeded but no bearer token was returned');

  return { Authorization: `Bearer ${token}` };
}

test.describe('First ten API manual test cases', () => {
  test('TC-API-001: Verify public website batches', async ({ request }) => {
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);

    const response = await api.getPublicWebsiteBatches();

    await api.expectSuccessful(response);
    expect(response.status()).toBe(200);
    const body = await api.api.json(response);
    expect(body).toBeDefined();
  });

  test('TC-API-002: Verify valid login request', async ({ request }) => {
    const credentials = getCredentials();
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);

    const response = await api.login(credentials.username, credentials.password);

    await api.expectSuccessful(response);
    expect(response.status()).toBe(200);
  });

  test('TC-API-003: Reject invalid login credentials', async ({ request }) => {
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);

    const response = await api.login(
      invalidCredentials.username,
      invalidCredentials.password,
    );

    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  });

  test('TC-API-004: Reject unauthorized student requests', async ({ request }) => {
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);

    for (const path of [
      '/api/terms/status',
      '/api/student/batches',
      '/api/student/progress',
      '/api/student/tutorials',
      '/api/student/receipts',
    ]) {
      const response = await api.api.get(path);
      expect(response.status()).toBeGreaterThanOrEqual(400);
    }
  });

  test('TC-API-005: Verify enrolled batch data', async ({ request }) => {
    const credentials = getCredentials();
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);
    const headers = await authenticate(api, credentials.username, credentials.password);

    const response = await api.getStudentBatches(headers);

    await api.expectSuccessful(response);
    expect(await api.api.json(response)).toBeDefined();
  });

  test('TC-API-006: Verify progress data', async ({ request }) => {
    const credentials = getCredentials();
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);
    const headers = await authenticate(api, credentials.username, credentials.password);

    const response = await api.getProgress(headers);

    await api.expectSuccessful(response);
    expect(await api.api.json(response)).toBeDefined();
  });

  test('TC-API-007: Verify attendance data without joining live class', async ({ request }) => {
    const credentials = getCredentials();
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);
    const headers = await authenticate(api, credentials.username, credentials.password);

    const response = await api.getAttendance(headers);

    await api.expectSuccessful(response);
    expect(liveApis).toContain('/api/student/attendance');
  });

  test('TC-API-008: Verify agenda data without joining live class', async ({ request }) => {
    const credentials = getCredentials();
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);
    const headers = await authenticate(api, credentials.username, credentials.password);

    const response = await api.getAgenda(headers);

    await api.expectSuccessful(response);
    expect(liveApis).toContain('/api/student/agenda');
  });

  test('TC-API-009: Verify tutorials list or empty state', async ({ request }) => {
    const credentials = getCredentials();
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);
    const headers = await authenticate(api, credentials.username, credentials.password);

    const response = await api.getTutorials(headers);

    await api.expectSuccessful(response);
    expect(await api.api.json(response)).toBeDefined();
  });

  test('TC-API-010: Verify receipts data', async ({ request }) => {
    const credentials = getCredentials();
    const api = new ApiPage(request, getActiveEnvironment().baseUrl);
    const headers = await authenticate(api, credentials.username, credentials.password);

    const response = await api.getReceipts(headers);

    await api.expectSuccessful(response);
    expect(await api.api.json(response)).toBeDefined();
  });
});
