import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

/**
 * GET /api/bookings/[id]
 * Get single booking by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createServerClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data, error } = await supabase
      .from('bookings')
      .select('*, properties(title), profiles(email)')
      .eq('id', params.id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Check permissions
    const isClient = data.client_id === user.id;
    const isHost = data.host_id === user.id;
    const isAdmin = (data.profiles as { role?: string })?.role === 'admin';

    if (!isClient && !isHost && !isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/bookings/[id]
 * Update booking status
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
    const validTransitions: Record<string, string[]> = {
      PENDING: ['PAYMENT_LOCKED', 'CANCELLED'],
      PAYMENT_LOCKED: ['CHECKED_IN', 'CANCELLED', 'REFUNDED'],
      CHECKED_IN: ['COMPLETED'],
      COMPLETED: ['SETTLED'],
      SETTLED: [],
      CANCELLED: [],
      REFUNDED: [],
    };

    const allowedStatuses = validTransitions[booking.status] || [];
    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status transition from ${booking.status} to ${status}` },
        { status: 400 }
      );
    }

    // Check permissions
    const isClient = booking.client_id === user.id;
    const isHost = booking.host_id === user.id;

    if (!isClient && !isHost) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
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
      await supabase.from('escrow_transactions').insert({
        booking_id: params.id,
        from_user: booking.client_id,
        to_user: null,
        amount: booking.total_price,
        type: 'PAYMENT_LOCK',
        status: 'COMPLETED',
      });
    }

    if (status === 'SETTLED') {
      const commission = booking.total_price * 0.1;
      const hostAmount = booking.total_price - commission;

      await supabase.from('escrow_transactions').insert({
        booking_id: params.id,
        from_user: null,
        to_user: booking.host_id,
        amount: hostAmount,
        type: 'RELEASE_TO_HOST',
        status: 'COMPLETED',
      });

      await supabase.from('escrow_transactions').insert({
        booking_id: params.id,
        from_user: null,
        to_user: null,
        amount: commission,
        type: 'COMMISSION',
        status: 'COMPLETED',
      });

      // Update host wallet balance
      await supabase
        .from('escrow_wallets')
        .update({ balance: supabase.raw('balance + ' + hostAmount) })
        .eq('user_id', booking.host_id);
    }

    return NextResponse.json(updatedBooking);
  } catch (error) {
    console.error('Booking update API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
