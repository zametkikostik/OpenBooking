/** Database types for OpenBooking AGI Platform */
export type UserRole = 'client' | 'host' | 'admin';
export type BookingStatus = 'PENDING' | 'PAYMENT_LOCKED' | 'CHECKED_IN' | 'COMPLETED' | 'SETTLED' | 'CANCELLED' | 'REFUNDED';
export type PaymentStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'CHARGEBACK';
export type PaymentMethod = 'STRIPE' | 'YOOKASSA' | 'SBP' | 'MIR' | 'ADYEN' | 'KLARNA' | 'SEPA' | 'BORICA' | 'EPAY_BG' | 'USDT' | 'USDC' | 'ETH' | 'DAI' | 'OPENBOOKING_TOKEN';
export type Currency = 'USD' | 'EUR' | 'RUB' | 'BGN' | 'UAH' | 'GBP' | 'TRY' | 'PLN' | 'DAI' | 'USDC' | 'USDT' | 'ETH';
export type Locale = 'ru' | 'en' | 'bg' | 'ua' | 'de' | 'fr' | 'es' | 'pl' | 'tr';

export interface Profile {
  id: string; email: string; full_name?: string; avatar_url?: string; role: UserRole;
  phone?: string; country?: string; city?: string; preferred_language: string;
  preferred_currency: Currency; kyc_verified: boolean; risk_score: number;
  is_blocked: boolean; created_at: string; updated_at: string; last_login_at?: string;
}

export interface Property {
  id: string; host_id: string; title: string; description?: string; property_type: string;
  room_count?: number; bathroom_count?: number; max_guests: number; country: string; city: string;
  district?: string; address?: string; latitude?: number; longitude?: number;
  base_price_per_night: number; cleaning_fee?: number; service_fee?: number; currency: Currency;
  amenities?: string[]; images?: string[]; video_url?: string; is_active: boolean; is_verified: boolean;
  rating_avg: number; review_count: number; slug?: string; created_at: string; updated_at: string;
}

export interface Booking {
  id: string; property_id: string; room_id?: string; client_id: string; host_id: string;
  check_in: string; check_out: string; guest_count: number; nights_count: number;
  subtotal: number; cleaning_fee?: number; service_fee?: number; taxes?: number;
  discount?: number; total_price: number; currency: Currency; status: BookingStatus;
  special_requests?: string; fraud_score?: number; created_at: string; updated_at: string;
}

export interface Payment {
  id: string; booking_id: string; amount: number; currency: Currency; payment_method: PaymentMethod;
  status: PaymentStatus; provider_payment_id?: string; crypto_tx_hash?: string;
  card_last4?: string; card_brand?: string; risk_score: number; initiated_at: string;
  completed_at?: string; failed_at?: string;
}

export interface SafeVault {
  user_id: string; total_balance: number; invested_balance: number; available_balance: number;
  currency: Currency; aave_token_balance?: number; aave_apy?: number; total_yield_earned?: number;
  risk_score: number; health_factor?: number; asset_allocation?: Record<string, number>;
  created_at: string; updated_at: string;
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

export const SUPPORTED_LOCALES: Locale[] = ['ru', 'en', 'bg', 'ua', 'de', 'fr', 'es', 'pl', 'tr'];
export const LOCALE_NAMES: Record<Locale, string> = {
  ru: 'Русский', en: 'English', bg: 'Български', ua: 'Українська',
  de: 'Deutsch', fr: 'Français', es: 'Español', pl: 'Polski', tr: 'Türkçe',
};
