'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUserProfile } from '@/services/userService';
import { supabase } from '@/lib/supabase/client';

export default function LoginSuccess() {
  const router = useRouter();

  useEffect(() => {
    const handleRedirection = async () => {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError || !session) {
          console.error('Session error:', sessionError);
          router.push('/login');
          return;
        }

        const profile = await getUserProfile();
        
        if (!profile) {
          router.push('/error-profile');
          return;
        }

        if (!profile.companyId && profile.role !== 'SUPERADMIN') {
          router.push('/error-company');
          return;
        }

        switch (profile.role) {
          case 'USER':
          case 'SELLER':
          case 'ADMIN':
            router.push('/dashboard');
            break;
          case 'SUPERADMIN':
            router.push('/select-company');
            break;
          default:
            router.push('/error-role');
            break;
        }
      } catch (error) {
        console.error('Redirection error:', error);
        router.push('/error-profile');
      }
    };

    handleRedirection();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
        <p className="text-center text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
} 