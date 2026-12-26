import { test, expect } from '@playwright/test';

test.describe('Health endpoint', () => {
  test('GET /ping returns a successful health response @smoke', async ({ request }) => {
    const response = await request.get('/ping');
    expect(response.status()).toBe(201);
    expect(await response.text()).toBe('Created');
  });

  test('health response includes a content type', async ({ request }) => {
    const response = await request.get('/ping');
    expect(response.headers()['content-type']).toContain('text/plain');
  });
});
