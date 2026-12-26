import type { APIRequestContext } from '@playwright/test';
import type { Booking } from '../schemas/booking.schema';
import { BaseApi } from './base.api';

export class BookingApi extends BaseApi {
  constructor(request: APIRequestContext) { super(request); }

  async getBookingIds(params?: Record<string, string>) {
    return this.get('/booking', { params });
  }
  async getBooking(id: number | string) { return this.get(`/booking/${id}`); }
  async createBooking(booking: Partial<Booking>) { return this.post('/booking', booking); }
  async updateBooking(id: number, booking: Booking, token: string) {
    return this.put(`/booking/${id}`, booking, { headers: { Cookie: `token=${token}`, Accept: 'application/json', 'Content-Type': 'application/json' } });
  }
  async partialUpdateBooking(id: number, changes: Partial<Booking>, token: string) {
    return this.patch(`/booking/${id}`, changes, { headers: { Cookie: `token=${token}`, Accept: 'application/json', 'Content-Type': 'application/json' } });
  }
  async deleteBooking(id: number, token: string) {
    return this.delete(`/booking/${id}`, { headers: { Cookie: `token=${token}`, Accept: 'application/json' } });
  }
}
