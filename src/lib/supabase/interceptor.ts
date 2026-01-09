// This file creates a global fetch interceptor to redirect requests 
// from the incorrect Supabase URL to the correct one

/**
 * This intercepts fetch requests and replaces the incorrect Supabase URL with the correct one.
 * This is a temporary solution until all environment variables are properly updated.
 */

// Simple fetch interceptor
// Used to fix any issue with CSRF tokens
const originalFetch = global.fetch;

const INCORRECT_SUPABASE_URL = 'https://qnnrwkgvfqnyudpioxdx.supabase.co';
const CORRECT_SUPABASE_URL = 'https://acoudlbqtlgeucibhrpy.supabase.co';

export function initFetchInterceptor() {
  if (typeof window === 'undefined') return;

  console.log('[Interceptor] Initialized fetch interceptor');

  global.fetch = async function (...args) {
    const [resource, config] = args;
    
    // Check if the URL is the incorrect Supabase URL and redirect to the correct one
    if (resource && typeof resource === 'string' && resource.includes(INCORRECT_SUPABASE_URL)) {
      console.warn('[Interceptor] Detected request to incorrect Supabase URL. Redirecting to correct URL.');
      const correctedUrl = resource.replace(INCORRECT_SUPABASE_URL, CORRECT_SUPABASE_URL);
      
      console.log(`[Interceptor] Redirecting from ${resource} to ${correctedUrl}`);
      return originalFetch(correctedUrl, config);
    }

    // Log the request for debugging
    console.log('[Interceptor] Fetch request:', resource);

    // Continue with the original fetch
    return originalFetch(...args);
  };
} 