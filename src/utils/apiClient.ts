import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
  ) {}

  private withBasePath(path: string): string {
    return new URL(path, this.baseUrl).toString();
  }

  async get(path: string, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.get(this.withBasePath(path), { headers });
  }

  async post(
    path: string,
    data: unknown,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    return this.request.post(this.withBasePath(path), { data, headers });
  }

  async json(response: APIResponse): Promise<unknown> {
    return response.json();
  }
}
