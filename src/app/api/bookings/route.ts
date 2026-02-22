import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';
import { z } from 'zod';
import { BOOKING_FLOW } from '@/types/database';

const bookingSchema = z.object({
  property_id: z.string().uuid(),
  check_in: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  check_out: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guest_count: z.number().int().positive().optional(),
  special_requests: z.string().optional(),
});

/**
 * GET /api/bookings
 * List user's bookings
 */
export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    let query;
    if (profile?.role === 'host') {
      // Host sees bookings for their properties
      query = supabase
        .from('bookings')
        .select('*, properties(title), profiles(email)')
        .eq('host_id', user.id);
    } else {
      // Client sees their own bookings
      query = supabase
        .from('bookings')
        .select('*, properties(title)')
        .eq('client_id', user.id);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Bookings API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/bookings
 * Create a new booking
 */
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validated = bookingSchema.parse(body);

    // Get property details
    const { data: property, error: propertyError } = await supabase
      .from('properties')
      .select('*, profiles(email)')
      .eq('id', validated.property_id)
      .single();

    if (propertyError || !property) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }

    // Calculate total price
    const checkIn = new Date(validated.check_in);
    const checkOut = new Date(validated.check_out);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * parseFloat(property.price_per_night);

    // Create booking
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        property_id: validated.property_id,
        client_id: user.id,
        host_id: property.host_id,
        check_in: validated.check_in,
        check_out: validated.check_out,
        total_price: totalPrice,
        status: 'PENDING',
        guest_count: validated.guest_count || 1,
        special_requests: validated.special_requests,
      })
      .select()
      .single();

    if (bookingError) throw bookingError;

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Bookings API error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/bookings/[id]
 * Update booking status (state machine)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createServerClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { status } = body;

    // Get current booking
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', params.id)
      .single();

    if (bookingError || !booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Validate status transition
    const allowedTransitions = BOOKING_FLOW[booking.status];
    if (!allowedTransitions.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status transition from ${booking.status} to ${status}` },
        { status: 400 }
      );
    }

    // Check permissions
    const isClient = booking.client_id === user.id;
    const isHost = booking.host_id === user.id;

    if (!isClient && !isHost) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Update booking status
    const { data: updatedBooking, error: updateError } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', params.id)
      .select()
      .single();

    if (updateError) throw updateError;

    // Handle Escrow transactions based on status
    if (status === 'PAYMENT_LOCKED') {
      // Lock payment in escrow
      await supabase.from('escrow_transactions').insert({
        booking_id: params.id,
        from_user: booking.client_id,
        to_user: null, // Held in escrow
        amount: booking.total_price,
        type: 'PAYMENT_LOCK',
        status: 'COMPLETED',
      });
    }

    if (status === 'SETTLED') {
      // Release payment to host
      await supabase.from('escrow_transactions').insert({
        booking_id: params.id,
        from_user: null,
        to_user: booking.host_id,
        amount: booking.total_price * 0.9, // 90% to host (10% commission)
        type: 'RELEASE_TO_HOST',
        status: 'COMPLETED',
      });

      // Commission
      await supabase.from('escrow_transactions').insert({
        booking_id: params.id,
        from_user: null,
        to_user: null, // Platform commission
        amount: booking.total_price * 0.1,
        type: 'COMMISSION',
        status: 'COMPLETED',
      });

      // Update host wallet
      await supabase.rpc('increment_wallet_balance', {
        p_user_id: booking.host_id,
        p_amount: booking.total_price * 0.9,
      });
    }

    return NextResponse.json(updatedBooking);
  } catch (error) {
    console.error('Bookings API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
