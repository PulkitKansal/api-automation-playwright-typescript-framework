import { test, expect } from '../src/fixtures/api.fixture';
import { createBooking } from '../src/data/booking.data';
import { BookingSchema, CreateBookingResponseSchema } from '../src/schemas/booking.schema';

test.describe('Booking API - read operations', () => {
  test('GET /booking returns an array of booking IDs @smoke', async ({ bookingApi }) => {
    const response = await bookingApi.getBookingIds();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    if (body.length) expect(body[0]).toHaveProperty('bookingid');
  });

  test('GET /booking supports firstname filter', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBookingIds({ firstname: createdBooking.body.firstname });
    expect(response.status()).toBe(200);
    const ids = await response.json() as Array<{ bookingid: number }>;
    expect(ids.some(item => item.bookingid === createdBooking.id)).toBeTruthy();
  });

  test('GET /booking supports lastname filter', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBookingIds({ lastname: createdBooking.body.lastname });
    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });

  test('GET /booking/:id returns the created booking with valid schema @smoke', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBooking(createdBooking.id);
    expect(response.status()).toBe(200);
    const parsed = BookingSchema.safeParse(await response.json());
    expect(parsed.success).toBeTruthy();
    expect(await response.json()).toMatchObject(createdBooking.body);
  });

  test('GET /booking/:id for an unknown ID returns not found @negative', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking(999999999);
    expect(response.status()).toBe(404);
  });

  test('GET /booking/:id rejects a non-numeric ID @negative', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking('not-a-number');
    expect([404, 400]).toContain(response.status());
  });
});

test.describe('Booking API - create operations', () => {
  test('POST /booking creates a booking and returns its ID @smoke', async ({ bookingApi }) => {
    const booking = createBooking();
    const response = await bookingApi.createBooking(booking);
    expect(response.status()).toBe(200);
    const parsed = CreateBookingResponseSchema.safeParse(await response.json());
    expect(parsed.success).toBe(true);
    if (!parsed.success) throw parsed.error;
    expect(parsed.data.booking).toMatchObject(booking);
  });

  test('created booking can be retrieved immediately', async ({ bookingApi }) => {
    const booking = createBooking();
    const createResponse = await bookingApi.createBooking(booking);
    const id = (await createResponse.json()).bookingid as number;
    const getResponse = await bookingApi.getBooking(id);
    expect(getResponse.status()).toBe(200);
    expect(await getResponse.json()).toMatchObject(booking);
  });

  test('POST /booking rejects an empty body @negative', async ({ request }) => {
    const response = await request.post('/booking', { data: {} });
    expect([400, 500]).toContain(response.status());
  });

  test('POST /booking rejects an invalid content type @negative', async ({ request }) => {
    const response = await request.post('/booking', { data: 'not-json', headers: { 'Content-Type': 'text/plain' } });
    expect([400, 500]).toContain(response.status());
  });
});

test.describe('Booking API - update operations', () => {
  test('PUT /booking/:id updates all booking fields @smoke', async ({ bookingApi, createdBooking, authToken }) => {
    const updated = createBooking({ firstname: 'UpdatedFirst', lastname: 'UpdatedLast', totalprice: 599, depositpaid: false });
    const response = await bookingApi.updateBooking(createdBooking.id, updated, authToken);
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(updated);
    const verify = await bookingApi.getBooking(createdBooking.id);
    expect(await verify.json()).toMatchObject(updated);
  });

  test('PATCH /booking/:id updates only supplied fields @smoke', async ({ bookingApi, createdBooking, authToken }) => {
    const response = await bookingApi.partialUpdateBooking(createdBooking.id, { firstname: 'PatchUpdated' }, authToken);
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ firstname: 'PatchUpdated', lastname: createdBooking.body.lastname });
  });

  test('PUT without authentication is rejected @negative', async ({ request, createdBooking }) => {
    const response = await request.put(`/booking/${createdBooking.id}`, { data: createdBooking.body });
    expect([401, 403]).toContain(response.status());
  });

  test('PATCH with an invalid token is rejected @negative', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.partialUpdateBooking(createdBooking.id, { firstname: 'NoAuth' }, 'invalid-token');
    expect([401, 403]).toContain(response.status());
  });

  test('PUT with an unknown booking ID is not successful @negative', async ({ bookingApi, authToken }) => {
    const response = await bookingApi.updateBooking(999999999, createBooking(), authToken);
    expect([400, 404, 405]).toContain(response.status());
  });
});

test.describe('Booking API - delete operations', () => {
  test('DELETE /booking/:id deletes a booking @smoke', async ({ bookingApi, createdBooking, authToken }) => {
    const response = await bookingApi.deleteBooking(createdBooking.id, authToken);
    expect([200, 201, 204]).toContain(response.status());
    const verify = await bookingApi.getBooking(createdBooking.id);
    expect(verify.status()).toBe(404);
  });

  test('DELETE without authentication is rejected @negative', async ({ request, createdBooking }) => {
    const response = await request.delete(`/booking/${createdBooking.id}`);
    expect([401, 403]).toContain(response.status());
  });

  test('DELETE with an invalid token is rejected @negative', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.deleteBooking(createdBooking.id, 'invalid-token');
    expect([401, 403]).toContain(response.status());
  });
});

test.describe('Booking API - response and contract checks', () => {
  test('booking response includes JSON content type', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBooking(createdBooking.id);
    expect(response.headers()['content-type']).toContain('application/json');
  });

  test('create response contains a positive integer booking ID', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(createBooking());
    const body = await response.json();
    expect(Number.isInteger(body.bookingid)).toBeTruthy();
    expect(body.bookingid).toBeGreaterThan(0);
  });

  test('booking dates preserve ISO date format', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBooking(createdBooking.id);
    const body = await response.json();
    expect(body.bookingdates.checkin).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(body.bookingdates.checkout).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
