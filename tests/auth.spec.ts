import { test, expect } from '../src/fixtures/api.fixture';
import { validCredentials } from '../src/data/booking.data';

test.describe('Authentication API', () => {
  test('valid credentials generate a token @smoke', async ({ authApi }) => {
    const response = await authApi.createToken(validCredentials.username, validCredentials.password);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeTruthy();
    expect(typeof body.token).toBe('string');
  });

  test('invalid password returns a credential error @negative', async ({ authApi }) => {
    const response = await authApi.createToken(validCredentials.username, 'wrong-password');
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ reason: 'Bad credentials' });
  });

  test('invalid username returns a credential error @negative', async ({ authApi }) => {
    const response = await authApi.createToken('unknown-user', validCredentials.password);
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ reason: 'Bad credentials' });
  });

  test('empty credentials do not return a token @negative', async ({ authApi }) => {
    const response = await authApi.createToken('', '');
    const body = await response.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBeTruthy();
  });

  test('missing password does not return a token @negative', async ({ request }) => {
    const response = await request.post('/auth', { data: { username: validCredentials.username } });
    expect(response.status()).toBe(200);
    expect((await response.json()).token).toBeUndefined();
  });
});
