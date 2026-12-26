import type { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}

  protected async get(path: string, options: Parameters<APIRequestContext['get']>[1] = {}): Promise<APIResponse> {
    return this.request.get(path, options);
  }

  protected async post(path: string, data?: unknown, options: Parameters<APIRequestContext['post']>[1] = {}): Promise<APIResponse> {
    return this.request.post(path, { ...options, data });
  }

  protected async put(path: string, data?: unknown, options: Parameters<APIRequestContext['put']>[1] = {}): Promise<APIResponse> {
    return this.request.put(path, { ...options, data });
  }

  protected async patch(path: string, data?: unknown, options: Parameters<APIRequestContext['patch']>[1] = {}): Promise<APIResponse> {
    return this.request.patch(path, { ...options, data });
  }

  protected async delete(path: string, options: Parameters<APIRequestContext['delete']>[1] = {}): Promise<APIResponse> {
    return this.request.delete(path, options);
  }
}
