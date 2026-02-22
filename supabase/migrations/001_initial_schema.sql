-- =====================================================
-- OPENBOOKING DATABASE SCHEMA
-- Phase 1: Core Escrow System
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

CREATE TYPE booking_status AS ENUM (
  'PENDING',
  'PAYMENT_LOCKED',
  'CHECKED_IN',
  'COMPLETED',
  'SETTLED',
  'CANCELLED',
  'REFUNDED'
);

CREATE TYPE user_role AS ENUM ('client', 'host', 'admin');

-- =====================================================
-- PROFILES (Users)
-- =====================================================

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'client',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_email ON profiles(email);

-- =====================================================
-- PROPERTIES
-- =====================================================

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  price_per_night NUMERIC(10, 2) NOT NULL CHECK (price_per_night >= 0),
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT,
  amenities TEXT[],
  images TEXT[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_properties_host ON properties(host_id);
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_country ON properties(country);
CREATE INDEX idx_properties_active ON properties(is_active);

-- =====================================================
-- BOOKINGS (State Machine)
-- =====================================================

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  host_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  
  total_price NUMERIC(10, 2) NOT NULL CHECK (total_price >= 0),
  status booking_status NOT NULL DEFAULT 'PENDING',
  
  guest_count INTEGER DEFAULT 1,
  special_requests TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  CONSTRAINT check_dates CHECK (check_out > check_in)
);

CREATE INDEX idx_bookings_property ON bookings(property_id);
CREATE INDEX idx_bookings_client ON bookings(client_id);
CREATE INDEX idx_bookings_host ON bookings(host_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_dates ON bookings(check_in, check_out);

-- =====================================================
-- ESCROW WALLETS
-- =====================================================

CREATE TABLE escrow_wallets (
  user_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  balance NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (balance >= 0),
  currency TEXT NOT NULL DEFAULT 'USD',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_escrow_wallets_balance ON escrow_wallets(balance);

-- =====================================================
-- ESCROW TRANSACTIONS
-- =====================================================

CREATE TABLE escrow_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  from_user UUID REFERENCES profiles(id) ON DELETE SET NULL,
  to_user UUID REFERENCES profiles(id) ON DELETE SET NULL,
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  type TEXT NOT NULL CHECK (type IN (
    'DEPOSIT',
    'PAYMENT_LOCK',
    'RELEASE_TO_HOST',
    'REFUND_TO_CLIENT',
    'COMMISSION',
    'ADJUSTMENT'
  )),
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN (
    'PENDING',
    'PROCESSING',
    'COMPLETED',
    'FAILED',
    'CANCELLED'
  )),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  processed_at TIMESTAMPTZ
);

CREATE INDEX idx_escrow_transactions_booking ON escrow_transactions(booking_id);
CREATE INDEX idx_escrow_transactions_from ON escrow_transactions(from_user);
CREATE INDEX idx_escrow_transactions_to ON escrow_transactions(to_user);
CREATE INDEX idx_escrow_transactions_status ON escrow_transactions(status);
CREATE INDEX idx_escrow_transactions_type ON escrow_transactions(type);

-- =====================================================
-- BOOKING STATUS HISTORY (Audit Trail)
-- =====================================================

CREATE TABLE booking_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  old_status booking_status,
  new_status booking_status NOT NULL,
  changed_by UUID REFERENCES profiles(id),
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_booking_history_booking ON booking_status_history(booking_id);
CREATE INDEX idx_booking_history_changed_by ON booking_status_history(changed_by);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE escrow_wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE escrow_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_status_history ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- PROFILES POLICIES
-- =====================================================

-- Users can view their own profile
CREATE POLICY "users_view_own_profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "users_update_own_profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY "admins_view_all_profiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- PROPERTIES POLICIES
-- =====================================================

-- Anyone can view active properties
CREATE POLICY "anyone_view_active_properties"
  ON properties FOR SELECT
  USING (is_active = TRUE);

-- Hosts can view their own properties (including inactive)
CREATE POLICY "hosts_view_own_properties"
  ON properties FOR SELECT
  USING (auth.uid() = host_id);

-- Hosts can insert their own properties
CREATE POLICY "hosts_insert_properties"
  ON properties FOR INSERT
  WITH CHECK (auth.uid() = host_id);

-- Hosts can update their own properties
CREATE POLICY "hosts_update_properties"
  ON properties FOR UPDATE
  USING (auth.uid() = host_id);

-- Hosts can delete their own properties
CREATE POLICY "hosts_delete_properties"
  ON properties FOR DELETE
  USING (auth.uid() = host_id);

-- =====================================================
-- BOOKINGS POLICIES
-- =====================================================

-- Clients can view their own bookings
CREATE POLICY "clients_view_own_bookings"
  ON bookings FOR SELECT
  USING (auth.uid() = client_id);

-- Hosts can view bookings for their properties
CREATE POLICY "hosts_view_own_bookings"
  ON bookings FOR SELECT
  USING (auth.uid() = host_id);

-- Clients can create bookings
CREATE POLICY "clients_create_bookings"
  ON bookings FOR INSERT
  WITH CHECK (auth.uid() = client_id);

-- Clients can update booking status (limited transitions)
CREATE POLICY "clients_update_bookings"
  ON bookings FOR UPDATE
  USING (auth.uid() = client_id);

-- Hosts can update booking status (limited transitions)
CREATE POLICY "hosts_update_bookings"
  ON bookings FOR UPDATE
  USING (auth.uid() = host_id);

-- =====================================================
-- ESCROW WALLETS POLICIES
-- =====================================================

-- Users can view their own wallet
CREATE POLICY "users_view_own_wallet"
  ON escrow_wallets FOR SELECT
  USING (auth.uid() = user_id);

-- Admins can view all wallets
CREATE POLICY "admins_view_all_wallets"
  ON escrow_wallets FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- ESCROW TRANSACTIONS POLICIES
-- =====================================================

-- Users can view their own transactions (as sender or receiver)
CREATE POLICY "users_view_own_transactions"
  ON escrow_transactions FOR SELECT
  USING (auth.uid() = from_user OR auth.uid() = to_user);

-- Admins can view all transactions
CREATE POLICY "admins_view_all_transactions"
  ON escrow_transactions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- BOOKING HISTORY POLICIES
-- =====================================================

-- Users can view history for their bookings
CREATE POLICY "users_view_own_booking_history"
  ON booking_status_history FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM bookings
      WHERE bookings.id = booking_status_history.booking_id
      AND (bookings.client_id = auth.uid() OR bookings.host_id = auth.uid())
    )
  );

-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(
      (SELECT role FROM profiles WHERE id = NEW.id),
      'client'
    )
  )
  ON CONFLICT (id) DO NOTHING;
  
  -- Create escrow wallet for new user
  INSERT INTO escrow_wallets (user_id, balance)
  VALUES (NEW.id, 0)
  ON CONFLICT (user_id) DO NOTHING;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply timestamp triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_escrow_wallets_updated_at BEFORE UPDATE ON escrow_wallets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to track booking status changes
CREATE OR REPLACE FUNCTION track_booking_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO booking_status_history (booking_id, old_status, new_status, changed_by)
    VALUES (NEW.id, OLD.status, NEW.status, auth.uid());
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for booking status tracking
CREATE TRIGGER track_booking_status_changes
  AFTER UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION track_booking_status_change();

-- Function to validate booking status transitions
CREATE OR REPLACE FUNCTION validate_booking_status_transition()
RETURNS TRIGGER AS $$
DECLARE
  valid_transitions JSONB := '{
    "PENDING": ["PAYMENT_LOCKED", "CANCELLED"],
    "PAYMENT_LOCKED": ["CHECKED_IN", "CANCELLED", "REFUNDED"],
    "CHECKED_IN": ["COMPLETED"],
    "COMPLETED": ["SETTLED"],
    "SETTLED": [],
    "CANCELLED": [],
    "REFUNDED": []
  }'::JSONB;
  allowed_statuses TEXT[];
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    allowed_statuses := ARRAY(
      SELECT jsonb_array_elements_text(valid_transitions->OLD.status)
    );
    
    IF NOT (NEW.status = ANY(allowed_statuses)) THEN
      RAISE EXCEPTION 'Invalid booking status transition from % to %', OLD.status, NEW.status
      USING ERRCODE = '23000';
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for booking status validation
CREATE TRIGGER validate_booking_status_transitions
  BEFORE UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION validate_booking_status_transition();

-- =====================================================
-- SEED DATA (Development only)
-- =====================================================

-- This section is for development/testing only
-- Uncomment in development, remove in production

/*
-- Create test admin user (you'll need to create via Supabase Auth first)
-- Then update their role
UPDATE profiles SET role = 'admin' WHERE email = 'admin@example.com';

-- Create test properties
INSERT INTO properties (host_id, title, description, price_per_night, country, city)
SELECT 
  id as host_id,
  'Test Apartment in Sofia' as title,
  'Beautiful apartment in the city center' as description,
  50.00 as price_per_night,
  'Bulgaria' as country,
  'Sofia' as city
FROM profiles 
WHERE email = 'host@example.com'
LIMIT 1;
*/
