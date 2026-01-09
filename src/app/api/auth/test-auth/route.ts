import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/lib/supabase/config';

export async function GET(request: Request) {
  try {
    // Check Supabase config
    const configInfo = {
      url: SUPABASE_URL,
      keyLength: SUPABASE_ANON_KEY?.length || 0,
      keyPreview: SUPABASE_ANON_KEY?.substring(0, 20) + '...',
    };

    // Try to get the session
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

    // Try to query the database (this will test the API key authorization)
    const { data: profilesData, error: profilesError } = await supabase.from('profiles').select('count').single();
    
    // Check if the profiles table exists and is accessible
    const { data: tablesData, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .eq('table_name', 'profiles');

    return NextResponse.json({
      status: 'success',
      config: configInfo,
      session: {
        exists: !!sessionData?.session,
        error: sessionError ? sessionError.message : null,
      },
      profiles: {
        data: profilesData,
        error: profilesError ? profilesError.message : null,
      },
      tables: {
        data: tablesData,
        error: tablesError ? tablesError.message : null,
      },
      headers: {
        apikey: !!request.headers.get('apikey'),
        authorization: !!request.headers.get('authorization'),
      }
    });
  } catch (error: any) {
    return NextResponse.json({
      status: 'error',
      message: error.message || 'An error occurred',
      stack: error.stack
    }, { status: 500 });
  }
} 