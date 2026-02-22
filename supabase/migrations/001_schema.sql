-- OPENBOOKING DATABASE SCHEMA
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE user_role AS ENUM ('client', 'host', 'admin');
CREATE TYPE booking_status AS ENUM ('PENDING', 'PAYMENT_LOCKED', 'CHECKED_IN', 'COMPLETED', 'SETTLED', 'CANCELLED', 'REFUNDED');

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  role user_role NOT NULL DEFAULT 'client',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host_id UUID NOT NULL REFERENCES profiles(id),
  title TEXT NOT NULL,
  description TEXT,
  price_per_night NUMERIC(10,2) NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id),
  client_id UUID REFERENCES profiles(id),
  host_id UUID REFERENCES profiles(id),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  total_price NUMERIC(10,2) NOT NULL,
  status booking_status DEFAULT 'PENDING',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE escrow_wallets (
  user_id UUID PRIMARY KEY REFERENCES profiles(id),
  balance NUMERIC(12,2) DEFAULT 0
);

CREATE TABLE escrow_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id),
  from_user UUID,
  to_user UUID,
  amount NUMERIC(12,2) NOT NULL,
  type TEXT NOT NULL,
  status TEXT DEFAULT 'PENDING',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_view_own" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "anyone_view_properties" ON properties FOR SELECT USING (is_active = true);
CREATE POLICY "hosts_insert_properties" ON properties FOR INSERT WITH CHECK (auth.uid() = host_id);
CREATE POLICY "users_view_bookings" ON bookings FOR SELECT USING (auth.uid() = client_id OR auth.uid() = host_id);
CREATE POLICY "users_create_bookings" ON bookings FOR INSERT WITH CHECK (auth.uid() = client_id);
