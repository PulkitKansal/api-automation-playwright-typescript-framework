import { test, expect } from '../src/fixtures/api.fixture';

test.describe('Booking filters', () => {
  test('filter by first and last name together', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBookingIds({ firstname: createdBooking.body.firstname, lastname: createdBooking.body.lastname });
    expect(response.status()).toBe(200);
    const results = await response.json() as Array<{ bookingid: number }>;
    expect(results.some(item => item.bookingid === createdBooking.id)).toBeTruthy();
  });

  test('filter by check-in date', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBookingIds({ checkin: createdBooking.body.bookingdates.checkin });
    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });

  test('filter by check-out date', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBookingIds({ checkout: createdBooking.body.bookingdates.checkout });
    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });

  test('filter with unmatched name returns an array', async ({ bookingApi }) => {
    const response = await bookingApi.getBookingIds({ firstname: `NoMatch${Date.now()}` });
    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });
}
);
