import { test as base, expect } from '@playwright/test';
import { AuthApi } from '../clients/auth.api';
import { BookingApi } from '../clients/booking.api';
import { validCredentials, createBooking } from '../data/booking.data';
import type { Booking } from '../schemas/booking.schema';

type ApiFixtures = {
  authApi: AuthApi;
  bookingApi: BookingApi;
  authToken: string;
  createdBooking: { id: number; body: Booking };
};

export const test = base.extend<ApiFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },
  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },
  authToken: async ({ authApi }, use) => {
    const response = await authApi.createToken(validCredentials.username, validCredentials.password);
    expect(response.ok()).toBeTruthy();
    const payload = await response.json() as { token?: string };
    expect(payload.token).toBeTruthy();
    await use(payload.token!);
  },
  createdBooking: async ({ bookingApi }, use) => {
    const body = createBooking();
    const response = await bookingApi.createBooking(body);
    expect(response.status()).toBe(200);
    const payload = await response.json() as { bookingid: number };
    await use({ id: payload.bookingid, body });
  }
});

export { expect };
