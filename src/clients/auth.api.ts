import type { APIRequestContext } from '@playwright/test';
import { BaseApi } from './base.api';

export class AuthApi extends BaseApi {
  constructor(request: APIRequestContext) { super(request); }

  async createToken(username: string, password: string) {
    return this.post('/auth', { username, password });
  }
}
