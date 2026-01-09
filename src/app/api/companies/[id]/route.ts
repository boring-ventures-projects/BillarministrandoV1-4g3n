import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// GET handler to retrieve a specific company by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  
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
    
    // Fetch the company - RLS will ensure the user has appropriate access
    const { data: company, error } = await supabase
      .from('companies')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Company not found' },
          { status: 404 }
        );
      }
      
      console.error('Error fetching company:', error);
      return NextResponse.json(
        { error: 'Failed to fetch company' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(company);
    
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH handler to update a company (ADMIN or SUPERADMIN only)
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  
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
      .select('role, companyId')
      .eq('userId', user.id)
      .single();
    
    if (profileError || !profile) {
      return NextResponse.json(
        { error: 'User profile not found' },
        { status: 404 }
      );
    }
    
    // Only allow SUPERADMIN or company ADMIN to update
    if (profile.role !== 'SUPERADMIN' && (profile.role !== 'ADMIN' || profile.companyId !== id)) {
      return NextResponse.json(
        { error: 'Forbidden: Insufficient permissions to update this company' },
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
    
    // Update company
    const { data: company, error } = await supabase
      .from('companies')
      .update({
        name,
        address,
        phone,
        logoUrl,
        updatedAt: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating company:', error);
      return NextResponse.json(
        { error: 'Failed to update company' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(company);
    
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE handler for removing a company (SUPERADMIN only)
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  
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
    
    // Only allow SUPERADMIN to delete companies
    if (profile.role !== 'SUPERADMIN') {
      return NextResponse.json(
        { error: 'Forbidden: Only SUPERADMIN can delete companies' },
        { status: 403 }
      );
    }
    
    // Delete company
    const { error } = await supabase
      .from('companies')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting company:', error);
      return NextResponse.json(
        { error: 'Failed to delete company' },
        { status: 500 }
      );
    }
    
    return new NextResponse(null, { status: 204 });
    
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 