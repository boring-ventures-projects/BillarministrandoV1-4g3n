import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// GET handler to retrieve all companies accessible to the user
export async function GET() {
  try {
    const supabase = createClient();
    
    // Verify auth status
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Fetch companies - RLS policies will automatically filter results based on user role
    const { data: companies, error } = await supabase
      .from('companies')
      .select('*');
    
    if (error) {
      console.error('Error fetching companies:', error);
      return NextResponse.json(
        { error: 'Failed to fetch companies' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(companies);
    
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST handler for creating a new company (SUPERADMIN only)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, address, phone, logoUrl } = body;
    
    const supabase = createClient();
    
    // Verify auth status
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Fetch user profile to check role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('userId', user.id)
      .single();
    
    if (profileError || !profile) {
      return NextResponse.json(
        { error: 'User profile not found' },
        { status: 404 }
      );
    }
    
    // Ensure user is a SUPERADMIN
    if (profile.role !== 'SUPERADMIN') {
      return NextResponse.json(
        { error: 'Forbidden: Only SUPERADMIN can create companies' },
        { status: 403 }
      );
    }
    
    // Validate input
    if (!name) {
      return NextResponse.json(
        { error: 'Company name is required' },
        { status: 400 }
      );
    }
    
    // Create company
    const { data: company, error } = await supabase
      .from('companies')
      .insert([
        {
          name,
          address,
          phone,
          logoUrl
        }
      ])
      .select()
      .single();
    
    if (error) {
      console.error('Error creating company:', error);
      return NextResponse.json(
        { error: 'Failed to create company' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(company, { status: 201 });
    
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 