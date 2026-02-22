export type UserRole = 'client' | 'host' | 'admin';
export type BookingStatus = 'PENDING' | 'PAYMENT_LOCKED' | 'CHECKED_IN' | 'COMPLETED' | 'SETTLED' | 'CANCELLED' | 'REFUNDED';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface Property {
  id: string;
  host_id: string;
  title: string;
  description: string;
  price_per_night: number;
  country: string;
  city: string;
  is_active: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  property_id: string;
  client_id: string;
  host_id: string;
  check_in: string;
  check_out: string;
  total_price: number;
  status: BookingStatus;
  created_at: string;
}

export const BOOKING_FLOW: Record<BookingStatus, BookingStatus[]> = {
  PENDING: ['PAYMENT_LOCKED', 'CANCELLED'],
  PAYMENT_LOCKED: ['CHECKED_IN', 'CANCELLED', 'REFUNDED'],
  CHECKED_IN: ['COMPLETED'],
  COMPLETED: ['SETTLED'],
  SETTLED: [],
  CANCELLED: [],
  REFUNDED: [],
};
