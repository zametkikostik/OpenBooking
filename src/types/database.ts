/**
 * Database types for OpenBooking
 */

export type UserRole = 'client' | 'host' | 'admin';

export type BookingStatus = 
  | 'PENDING'
  | 'PAYMENT_LOCKED'
  | 'CHECKED_IN'
  | 'COMPLETED'
  | 'SETTLED'
  | 'CANCELLED'
  | 'REFUNDED';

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

export interface EscrowWallet {
  user_id: string;
  balance: number;
}

export interface EscrowTransaction {
  id: string;
  booking_id: string;
  from_user: string | null;
  to_user: string | null;
  amount: number;
  type: string;
  status: string;
  created_at: string;
}

// Booking flow state machine
export const BOOKING_FLOW: Record<BookingStatus, BookingStatus[]> = {
  PENDING: ['PAYMENT_LOCKED', 'CANCELLED'],
  PAYMENT_LOCKED: ['CHECKED_IN', 'CANCELLED', 'REFUNDED'],
  CHECKED_IN: ['COMPLETED'],
  COMPLETED: ['SETTLED'],
  SETTLED: [],
  CANCELLED: [],
  REFUNDED: [],
};
