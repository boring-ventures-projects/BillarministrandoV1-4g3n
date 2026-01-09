import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config';

// This client is used to include the selected company ID in the headers
// for company-specific API calls
export function createCompanyClient(companyId: string) {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
    global: {
      headers: {
        'x-company-id': companyId,
      },
    },
  });
} 