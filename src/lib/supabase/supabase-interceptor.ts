/**
 * Supabase interceptor to fix issues with mismatched URLs in the SDK
 */

// The incorrect URL from a misconfigured env file
const INCORRECT_SUPABASE_URL = 'https://qnnrwkgvfqnyudpioxdx.supabase.co';
// The correct URL that should be used
const CORRECT_SUPABASE_URL = 'https://acoudlbqtlgeucibhrpy.supabase.co';

/**
 * Patches the Supabase client to redirect requests from the wrong URL to the correct one
 * This should be called before any Supabase client is created
 */
export function initSupabaseInterceptor() {
  if (typeof window === 'undefined') return;

  console.warn('[Supabase Interceptor] Initializing Supabase interceptor');

  // Create or get the original createClient function
  const originalCreateClient = (window as any).__originalSupabaseCreateClient || 
    window.supabase?.createClient;

  // If we've already patched, don't do it again
  if ((window as any).__supabaseInterceptorInitialized) return;
  
  // If Supabase is not loaded yet, we need to watch for it
  if (!window.supabase) {
    console.warn('[Supabase Interceptor] Supabase not available yet, setting up observer');
    
    // Watch for Supabase to be loaded
    Object.defineProperty(window, 'supabase', {
      configurable: true,
      enumerable: true,
      get: function() {
        return this.__supabaseValue;
      },
      set: function(newValue) {
        this.__supabaseValue = newValue;
        patchSupabaseClient();
        console.warn('[Supabase Interceptor] Patched Supabase client via observer');
      }
    });
    
    return;
  }
  
  patchSupabaseClient();
  
  function patchSupabaseClient() {
    if (!window.supabase?.createClient) {
      console.error('[Supabase Interceptor] No createClient found on window.supabase');
      return;
    }
    
    // Save the original function
    (window as any).__originalSupabaseCreateClient = window.supabase.createClient;
    
    // Override the createClient method
    window.supabase.createClient = function(...args: any[]) {
      // Fix URL if it's the incorrect one
      if (args.length > 0 && args[0] === INCORRECT_SUPABASE_URL) {
        console.warn(`[Supabase Interceptor] Redirecting Supabase URL from ${INCORRECT_SUPABASE_URL} to ${CORRECT_SUPABASE_URL}`);
        args[0] = CORRECT_SUPABASE_URL;
      }
      
      // Call the original function with fixed arguments
      return (window as any).__originalSupabaseCreateClient.apply(this, args);
    };
    
    (window as any).__supabaseInterceptorInitialized = true;
    console.warn('[Supabase Interceptor] Successfully patched Supabase createClient');
  }
}

// Add Supabase to the Window interface
declare global {
  interface Window {
    supabase?: {
      createClient: (...args: any[]) => any;
      [key: string]: any;
    };
  }
} 