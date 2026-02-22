/**
 * Generated Supabase Database Types
 * These types are auto-generated from your Supabase schema
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          role: 'client' | 'host' | 'admin';
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role: 'client' | 'host' | 'admin';
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: 'client' | 'host' | 'admin';
          created_at?: string;
        };
      };
      properties: {
        Row: {
          id: string;
          host_id: string;
          title: string;
          description: string;
          price_per_night: number;
          country: string;
          city: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          host_id: string;
          title: string;
          description: string;
          price_per_night: number;
          country: string;
          city: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          host_id?: string;
          title?: string;
          description?: string;
          price_per_night?: number;
          country?: string;
          city?: string;
          created_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          property_id: string;
          client_id: string;
          host_id: string;
          check_in: string;
          check_out: string;
          total_price: number;
          status: 'PENDING' | 'PAYMENT_LOCKED' | 'CHECKED_IN' | 'COMPLETED' | 'SETTLED' | 'CANCELLED' | 'REFUNDED';
          created_at: string;
        };
        Insert: {
          id?: string;
          property_id: string;
          client_id: string;
          host_id: string;
          check_in: string;
          check_out: string;
          total_price: number;
          status?: 'PENDING' | 'PAYMENT_LOCKED' | 'CHECKED_IN' | 'COMPLETED' | 'SETTLED' | 'CANCELLED' | 'REFUNDED';
          created_at?: string;
        };
        Update: {
          id?: string;
          property_id?: string;
          client_id?: string;
          host_id?: string;
          check_in?: string;
          check_out?: string;
          total_price?: number;
          status?: 'PENDING' | 'PAYMENT_LOCKED' | 'CHECKED_IN' | 'COMPLETED' | 'SETTLED' | 'CANCELLED' | 'REFUNDED';
          created_at?: string;
        };
      };
      escrow_wallets: {
        Row: {
          user_id: string;
          balance: number;
        };
        Insert: {
          user_id: string;
          balance?: number;
        };
        Update: {
          user_id?: string;
          balance?: number;
        };
      };
      escrow_transactions: {
        Row: {
          id: string;
          booking_id: string;
          from_user: string | null;
          to_user: string | null;
          amount: number;
          type: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          from_user: string | null;
          to_user: string | null;
          amount: number;
          type: string;
          status: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          from_user?: string | null;
          to_user?: string | null;
          amount?: number;
          type?: string;
          status?: string;
          created_at?: string;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {
      booking_status: 'PENDING' | 'PAYMENT_LOCKED' | 'CHECKED_IN' | 'COMPLETED' | 'SETTLED' | 'CANCELLED' | 'REFUNDED';
    };
  };
}
