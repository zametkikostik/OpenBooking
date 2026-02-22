import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';
import { z } from 'zod';

const propertySchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().optional(),
  price_per_night: z.number().positive(),
  country: z.string().min(1),
  city: z.string().min(1),
  address: z.string().optional(),
  amenities: z.array(z.string()).optional(),
});

/**
 * GET /api/properties
 * List all active properties
 */
export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient();
    
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get('city');
    const country = searchParams.get('country');
    const minPrice = searchParams.get('min_price');
    const maxPrice = searchParams.get('max_price');

    let query = supabase
      .from('properties')
      .select('*, profiles(email, role)')
      .eq('is_active', true);

    if (city) {
      query = query.ilike('city', `%${city}%`);
    }

    if (country) {
      query = query.ilike('country', `%${country}%`);
    }

    if (minPrice) {
      query = query.gte('price_per_night', parseFloat(minPrice));
    }

    if (maxPrice) {
      query = query.lte('price_per_night', parseFloat(maxPrice));
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Properties API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/properties
 * Create a new property (host only)
 */
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient();
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is a host
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'host') {
      return NextResponse.json(
        { error: 'Only hosts can create properties' },
        { status: 403 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validated = propertySchema.parse(body);

    // Create property
    const { data, error } = await supabase
      .from('properties')
      .insert({
        ...validated,
        host_id: user.id,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Properties API error:', error);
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
