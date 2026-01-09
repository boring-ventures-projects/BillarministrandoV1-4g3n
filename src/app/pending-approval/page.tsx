'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { getUserProfile } from '@/services/userService';

export default function PendingApproval() {
  const router = useRouter();

  useEffect(() => {
    async function checkProfile() {
      const profile = await getUserProfile();
      if (profile?.companyId) {
        router.push(`/company/${profile.companyId}/dashboard`);
      }
    }

    checkProfile();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Account Pending Approval
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your account has been created successfully, but it needs to be assigned to a company by an administrator. 
            Please wait for an administrator to assign you to a company.
          </p>
          <div className="flex justify-center">
            <button
              onClick={() => supabase.auth.signOut()}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 