-- =====================================================
-- OPENBOOKING AGI PLATFORM v3.0 ULTRA
-- Complete Database Schema with Escrow + DeFi + AI
-- =====================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pgvector";

-- ENUMS
CREATE TYPE user_role AS ENUM ('client', 'host', 'admin');
CREATE TYPE booking_status AS ENUM ('PENDING', 'PAYMENT_LOCKED', 'CHECKED_IN', 'COMPLETED', 'SETTLED', 'CANCELLED', 'REFUNDED');
CREATE TYPE payment_status AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED', 'CHARGEBACK');
CREATE TYPE payment_method AS ENUM ('STRIPE', 'YOOKASSA', 'SBP', 'MIR', 'ADYEN', 'KLARNA', 'SEPA', 'BORICA', 'EPAY_BG', 'USDT', 'USDC', 'ETH', 'DAI', 'OPENBOOKING_TOKEN');
CREATE TYPE escrow_event_type AS ENUM ('DEPOSIT', 'PAYMENT_LOCK', 'RELEASE_TO_HOST', 'REFUND_TO_CLIENT', 'COMMISSION', 'YIELD_EARNED', 'INVESTED', 'WITHDRAWN', 'ADJUSTMENT');
CREATE TYPE currency AS ENUM ('USD', 'EUR', 'RUB', 'BGN', 'UAH', 'GBP', 'TRY', 'PLN', 'DAI', 'USDC', 'USDT', 'ETH');

-- PROFILES
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  role user_role NOT NULL DEFAULT 'client',
  phone TEXT,
  country TEXT,
  city TEXT,
  preferred_language TEXT DEFAULT 'ru',
  preferred_currency currency DEFAULT 'USD',
  kyc_verified BOOLEAN DEFAULT FALSE,
  kyc_data JSONB,
  risk_score INTEGER DEFAULT 0,
  is_blocked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  last_login_at TIMESTAMPTZ
);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_email ON profiles(email);

-- PROPERTIES
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  property_type TEXT NOT NULL,
  room_count INTEGER,
  bathroom_count INTEGER,
  max_guests INTEGER NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  district TEXT,
  address TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  base_price_per_night NUMERIC(12, 2) NOT NULL,
  cleaning_fee NUMERIC(10, 2) DEFAULT 0,
  service_fee NUMERIC(10, 2) DEFAULT 0,
  currency currency DEFAULT 'USD',
  amenities TEXT[],
  images TEXT[],
  video_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  is_verified BOOLEAN DEFAULT FALSE,
  rating_avg DECIMAL(3, 2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  slug TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_properties_host ON properties(host_id);
CREATE INDEX idx_properties_location ON properties(country, city);
CREATE INDEX idx_properties_active ON properties(is_active);

-- ROOMS
CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  room_name TEXT NOT NULL,
  room_type TEXT,
  bed_count INTEGER,
  max_guests INTEGER NOT NULL,
  price_per_night NUMERIC(12, 2) NOT NULL,
  amenities TEXT[],
  images TEXT[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_rooms_property ON rooms(property_id);

-- BOOKINGS (State Machine Core)
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
  client_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  host_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guest_count INTEGER NOT NULL,
  nights_count INTEGER NOT NULL,
  subtotal NUMERIC(12, 2) NOT NULL,
  cleaning_fee NUMERIC(10, 2) DEFAULT 0,
  service_fee NUMERIC(10, 2) DEFAULT 0,
  taxes NUMERIC(10, 2) DEFAULT 0,
  discount NUMERIC(10, 2) DEFAULT 0,
  total_price NUMERIC(12, 2) NOT NULL,
  currency currency DEFAULT 'USD',
  status booking_status NOT NULL DEFAULT 'PENDING',
  special_requests TEXT,
  fraud_score INTEGER DEFAULT 0,
  risk_flags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  cancelled_at TIMESTAMPTZ,
  CONSTRAINT check_dates CHECK (check_out > check_in)
);
CREATE INDEX idx_bookings_property ON bookings(property_id);
CREATE INDEX idx_bookings_client ON bookings(client_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_dates ON bookings(check_in, check_out);

-- PAYMENTS
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  amount NUMERIC(12, 2) NOT NULL,
  currency currency DEFAULT 'USD',
  payment_method payment_method NOT NULL,
  status payment_status NOT NULL DEFAULT 'PENDING',
  provider_payment_id TEXT,
  provider_response JSONB,
  crypto_tx_hash TEXT,
  crypto_wallet_from TEXT,
  crypto_wallet_to TEXT,
  card_last4 TEXT,
  card_brand TEXT,
  fraud_check_result JSONB,
  risk_score INTEGER DEFAULT 0,
  initiated_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  failed_at TIMESTAMPTZ
);
CREATE INDEX idx_payments_booking ON payments(booking_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_method ON payments(payment_method);

-- ESCROW EVENTS (Blockchain-style ledger)
CREATE TABLE escrow_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  payment_id UUID REFERENCES payments(id) ON DELETE SET NULL,
  event_type escrow_event_type NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  currency currency DEFAULT 'USD',
  from_user UUID REFERENCES profiles(id),
  to_user UUID REFERENCES profiles(id),
  tx_hash TEXT,
  block_number BIGINT,
  contract_address TEXT,
  apy DECIMAL(5, 2),
  yield_earned NUMERIC(12, 2) DEFAULT 0,
  metadata JSONB DEFAULT '{}',
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_finalized BOOLEAN DEFAULT FALSE
);
CREATE INDEX idx_escrow_events_booking ON escrow_events(booking_id);
CREATE INDEX idx_escrow_events_type ON escrow_events(event_type);
CREATE INDEX idx_escrow_events_tx ON escrow_events(tx_hash);

-- SAFE VAULT (DeFi Yield Tracking - Aave)
CREATE TABLE safe_vaults (
  user_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  total_balance NUMERIC(12, 2) DEFAULT 0,
  invested_balance NUMERIC(12, 2) DEFAULT 0,
  available_balance NUMERIC(12, 2) DEFAULT 0,
  currency currency DEFAULT 'USD',
  aave_token_balance NUMERIC(12, 2) DEFAULT 0,
  aave_apy DECIMAL(5, 2) DEFAULT 0,
  last_yield_claim TIMESTAMPTZ,
  total_yield_earned NUMERIC(12, 2) DEFAULT 0,
  risk_score INTEGER DEFAULT 0,
  health_factor DECIMAL(5, 2) DEFAULT 1.0,
  asset_allocation JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- REVIEWS
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  overall_rating INTEGER NOT NULL CHECK (overall_rating BETWEEN 1 AND 5),
  cleanliness_rating INTEGER CHECK (cleanliness_rating BETWEEN 1 AND 5),
  accuracy_rating INTEGER CHECK (accuracy_rating BETWEEN 1 AND 5),
  communication_rating INTEGER CHECK (communication_rating BETWEEN 1 AND 5),
  location_rating INTEGER CHECK (location_rating BETWEEN 1 AND 5),
  check_in_rating INTEGER CHECK (check_in_rating BETWEEN 1 AND 5),
  value_rating INTEGER CHECK (value_rating BETWEEN 1 AND 5),
  title TEXT,
  comment TEXT NOT NULL,
  host_response TEXT,
  host_response_at TIMESTAMPTZ,
  sentiment_score DECIMAL(3, 2),
  ai_summary TEXT,
  is_verified BOOLEAN DEFAULT TRUE,
  is_hidden BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_booking_review UNIQUE (booking_id)
);
CREATE INDEX idx_reviews_property ON reviews(property_id);
CREATE INDEX idx_reviews_rating ON reviews(overall_rating);

-- SEO PAGES (AI Generated)
CREATE TABLE seo_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  locale TEXT NOT NULL DEFAULT 'ru',
  title TEXT NOT NULL,
  meta_description TEXT,
  meta_keywords TEXT[],
  h1_heading TEXT,
  content JSONB,
  canonical_url TEXT,
  og_image TEXT,
  schema_markup JSONB,
  target_city TEXT,
  target_district TEXT,
  target_property_type TEXT,
  target_season TEXT,
  page_views INTEGER DEFAULT 0,
  conversions INTEGER DEFAULT 0,
  ai_generated BOOLEAN DEFAULT TRUE,
  ai_model TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_seo_pages_slug ON seo_pages(slug);
CREATE INDEX idx_seo_pages_locale ON seo_pages(locale);
CREATE INDEX idx_seo_pages_published ON seo_pages(is_published);

-- LEGAL DOCS
CREATE TABLE legal_docs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doc_type TEXT NOT NULL,
  locale TEXT NOT NULL,
  version INTEGER NOT NULL,
  title TEXT NOT NULL,
  content JSONB NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  effective_from DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ANALYTICS EVENTS
CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name TEXT NOT NULL,
  event_category TEXT,
  user_id UUID REFERENCES profiles(id),
  session_id TEXT,
  page_url TEXT,
  country TEXT,
  city TEXT,
  device_type TEXT,
  properties JSONB,
  revenue NUMERIC(12, 2),
  currency currency,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_analytics_events_name ON analytics_events(event_name);
CREATE INDEX idx_analytics_events_user ON analytics_events(user_id);

-- REALTIME METRICS
CREATE TABLE realtime_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_name TEXT NOT NULL,
  metric_value NUMERIC NOT NULL,
  metric_unit TEXT,
  dimensions JSONB,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_realtime_metrics_name ON realtime_metrics(metric_name);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE escrow_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE safe_vaults ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE legal_docs ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE realtime_metrics ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
CREATE POLICY "users_view_own_profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "users_update_own_profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "admins_view_all_profiles" ON profiles FOR SELECT USING (EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'));

-- PROPERTIES POLICIES
CREATE POLICY "anyone_view_active_properties" ON properties FOR SELECT USING (is_active = TRUE);
CREATE POLICY "hosts_view_own_properties" ON properties FOR SELECT USING (auth.uid() = host_id);
CREATE POLICY "hosts_insert_properties" ON properties FOR INSERT WITH CHECK (auth.uid() = host_id);
CREATE POLICY "hosts_update_properties" ON properties FOR UPDATE USING (auth.uid() = host_id);
CREATE POLICY "hosts_delete_properties" ON properties FOR DELETE USING (auth.uid() = host_id);

-- BOOKINGS POLICIES
CREATE POLICY "clients_view_own_bookings" ON bookings FOR SELECT USING (auth.uid() = client_id OR auth.uid() = host_id);
CREATE POLICY "clients_create_bookings" ON bookings FOR INSERT WITH CHECK (auth.uid() = client_id);
CREATE POLICY "clients_update_bookings" ON bookings FOR UPDATE USING (auth.uid() = client_id OR auth.uid() = host_id);

-- PAYMENTS POLICIES
CREATE POLICY "users_view_own_payments" ON payments FOR SELECT USING (EXISTS (SELECT 1 FROM bookings b WHERE b.id = payments.booking_id AND (b.client_id = auth.uid() OR b.host_id = auth.uid())));

-- SAFE VAULT POLICIES
CREATE POLICY "users_view_own_vault" ON safe_vaults FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "users_update_own_vault" ON safe_vaults FOR UPDATE USING (auth.uid() = user_id);

-- FUNCTIONS & TRIGGERS
CREATE OR REPLACE FUNCTION handle_new_user() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, role, preferred_language)
  VALUES (NEW.id, NEW.email, 'client', 'ru')
  ON CONFLICT (id) DO NOTHING;
  INSERT INTO safe_vaults (user_id) VALUES (NEW.id) ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

CREATE OR REPLACE FUNCTION update_updated_at_column() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_safe_vaults_updated_at BEFORE UPDATE ON safe_vaults FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Validate booking status transitions
CREATE OR REPLACE FUNCTION validate_booking_status_transition() RETURNS TRIGGER AS $$
DECLARE
  valid_transitions JSONB := '{"PENDING": ["PAYMENT_LOCKED", "CANCELLED"], "PAYMENT_LOCKED": ["CHECKED_IN", "CANCELLED", "REFUNDED"], "CHECKED_IN": ["COMPLETED"], "COMPLETED": ["SETTLED"], "SETTLED": [], "CANCELLED": [], "REFUNDED": []}'::JSONB;
  allowed_statuses TEXT[];
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    allowed_statuses := ARRAY(SELECT jsonb_array_elements_text(valid_transitions->OLD.status));
    IF NOT (NEW.status = ANY(allowed_statuses)) THEN
      RAISE EXCEPTION 'Invalid booking status transition from % to %', OLD.status, NEW.status USING ERRCODE = '23000';
    END IF;
    INSERT INTO escrow_events (booking_id, event_type, amount, currency, description, metadata)
    VALUES (NEW.id, CASE NEW.status WHEN 'PAYMENT_LOCKED' THEN 'PAYMENT_LOCK' WHEN 'CHECKED_IN' THEN 'DEPOSIT' WHEN 'SETTLED' THEN 'RELEASE_TO_HOST' WHEN 'REFUNDED' THEN 'REFUND_TO_CLIENT' ELSE 'ADJUSTMENT' END, NEW.total_price, NEW.currency, 'Status: ' || OLD.status || ' -> ' || NEW.status, jsonb_build_object('old_status', OLD.status, 'new_status', NEW.status));
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER validate_booking_status_transitions BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION validate_booking_status_transition();

-- Update property stats on review
CREATE OR REPLACE FUNCTION update_property_stats_on_review() RETURNS TRIGGER AS $$
BEGIN
  UPDATE properties SET 
    rating_avg = (SELECT COALESCE(AVG(overall_rating), 0) FROM reviews WHERE property_id = NEW.property_id AND is_hidden = FALSE),
    review_count = (SELECT COUNT(*) FROM reviews WHERE property_id = NEW.property_id AND is_hidden = FALSE)
  WHERE id = NEW.property_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_review_created AFTER INSERT ON reviews FOR EACH ROW EXECUTE FUNCTION update_property_stats_on_review();
