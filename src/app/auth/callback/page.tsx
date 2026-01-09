'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { getUserProfile } from '@/services/userService';

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get the session from the URL hash
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Session error:', sessionError);
          router.push('/error-verification');
          return;
        }

        if (!session) {
          console.error('No session found');
          router.push('/error-verification');
          return;
        }

        // Get the user's profile
        const profile = await getUserProfile();

        if (!profile) {
          console.error('No profile found');
          router.push('/error-profile');
          return;
        }

        // Redirect based on role
        switch (profile.role) {
          case 'SUPERADMIN':
            router.push('/select-company');
            break;
          case 'USER':
          case 'SELLER':
          case 'ADMIN':
            if (!profile.companyId) {
              router.push('/error-company');
              return;
            }
            router.push('/dashboard');
            break;
          default:
            router.push('/error-role');
        }
      } catch (error) {
        console.error('Callback error:', error);
        router.push('/error-verification');
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Verifying your email...</h2>
        <p className="text-gray-600">Please wait while we complete the verification process.</p>
      </div>
    </div>
  );
} 