import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/supabase';
import { SUPABASE_URL, SUPABASE_SERVICE_KEY } from './config';

// This client should only be used on the server-side
// It uses the service role key which bypasses RLS
// Use for admin operations and protected API routes
let adminInstance: ReturnType<typeof createClient<Database>> | null = null;

export function getSupabaseAdmin() {
  if (adminInstance) {
    return adminInstance;
  }

  if (!SUPABASE_SERVICE_KEY) {
    console.warn('SUPABASE_SERVICE_ROLE_KEY is not defined. Admin operations may fail.');
  }

  adminInstance = createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
    auth: {
      autoRefreshToken: true,
      persistSession: false,
    },
  });

  return adminInstance;
}

export const supabaseAdmin = getSupabaseAdmin(); 