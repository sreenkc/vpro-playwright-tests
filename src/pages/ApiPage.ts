import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';

export class ApiPage {
  readonly api: ApiClient;

  constructor(request: APIRequestContext, baseUrl: string) {
    this.api = new ApiClient(request, baseUrl);
  }

  async getPublicWebsiteBatches(): Promise<APIResponse> {
    return this.api.get('/api/public/website-batches');
  }

  async login(identifier: string, password: string): Promise<APIResponse> {
    return this.api.post('/api/auth/login', { identifier, password });
  }

  async getTermsStatus(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/terms/status', headers);
  }

  async getStudentBatches(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/student/batches', headers);
  }

  async getAnnouncements(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/student/announcements', headers);
  }

  async getProgress(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/student/progress', headers);
  }

  async getAttendance(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/student/attendance', headers);
  }

  async getAgenda(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/student/agenda', headers);
  }

  async getTutorials(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/student/tutorials', headers);
  }

  async getReceipts(headers?: Record<string, string>): Promise<APIResponse> {
    return this.api.get('/api/student/receipts', headers);
  }

  async expectSuccessful(response: APIResponse): Promise<void> {
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(300);
  }

  async expectUnauthorized(response: APIResponse): Promise<void> {
    expect([401, 403]).toContain(response.status());
  }
}
