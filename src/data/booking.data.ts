import type { Booking } from '../schemas/booking.schema';

export function createBooking(overrides: Partial<Booking> = {}): Booking {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    firstname: `Pulkit${suffix}`,
    lastname: 'Automation',
    totalprice: 245,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
    ...overrides
  };
}

export const validCredentials = {
  username: process.env.API_USERNAME ?? 'admin',
  password: process.env.API_PASSWORD ?? 'password123'
};
