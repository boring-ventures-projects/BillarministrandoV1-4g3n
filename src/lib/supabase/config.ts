// Define the correct Supabase credentials as a single source of truth
export const SUPABASE_URL = 'https://acoudlbqtlgeucibhrpy.supabase.co';

export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFjb3VkbGJxdGxnZXVjaWJocnB5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU3MjI3MjQsImV4cCI6MjA2MTI5ODcyNH0.DPyFpXsLZOPKFhO2N8bOnIsfAzDdvOueeO32pOs0Y_k';

// For server-side admin operations
export const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// Add TypeScript support for the ENV global
declare global {
  interface Window {
    ENV?: {
      SUPABASE_URL?: string;
      SUPABASE_ANON_KEY?: string;
    };
  }
} 