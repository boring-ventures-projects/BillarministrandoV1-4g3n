import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/supabase';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config';

let supabaseInstance: ReturnType<typeof createClient<Database>> | null = null;

export function getSupabaseClient() {
  if (supabaseInstance) {
    return supabaseInstance;
  }
  
  console.log('[Supabase] Creating client with URL:', SUPABASE_URL);
  
  supabaseInstance = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: 'pkce',
      storageKey: 'supabase.auth.token',
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    },
    db: {
      schema: 'public',
    },
    global: {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
      },
      fetch: (...args) => {
        console.log('[Supabase Fetch]', args[0]);
        // Ensure the API key is always present in headers
        if (args[1] && typeof args[1] === 'object') {
          const options = args[1] as RequestInit;
          options.headers = {
            ...options.headers,
            'apikey': SUPABASE_ANON_KEY,
          };
        }
        return fetch(...args);
      }
    }
  });

  return supabaseInstance;
} 