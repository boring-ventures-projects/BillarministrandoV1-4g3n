'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/providers/auth-provider';
import { useCompany } from '@/providers/company-provider';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useRouter } from 'next/navigation';
import { getUserProfile, UserProfile } from '@/services/userService';

export default function CompaniesPage() {
  const { user, session, loading } = useAuth();
  const { selectedCompany, loading: companyLoading } = useCompany();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadProfile() {
      if (user && !loading) {
        try {
          const userProfile = await getUserProfile();
          setProfile(userProfile);
          
          // Redirect if user is not a SUPERADMIN
          if (userProfile && userProfile.role !== 'SUPERADMIN') {
            router.push('/dashboard');
          }
        } catch (error) {
          console.error('Error loading profile:', error);
        } finally {
          setProfileLoading(false);
        }
      }
    }
    
    loadProfile();
  }, [user, loading, router]);

  if (loading || companyLoading || profileLoading) {
    return <div className="flex h-screen items-center justify-center">
      <div className="animate-pulse text-gray-500">Loading companies...</div>
    </div>;
  }

  if (!session || !user) {
    return <div className="flex h-screen items-center justify-center">
      <div className="text-gray-500">Please sign in to access companies management</div>
    </div>;
  }

  if (!profile || profile.role !== 'SUPERADMIN') {
    return <div className="flex h-screen items-center justify-center">
      <div className="text-gray-500">You do not have permission to access this page</div>
    </div>;
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Companies Management</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <p className="text-lg text-center py-8">Companies Management Coming Soon</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">This page will allow SuperAdmins to create, edit, and manage companies in the system.</p>
        </div>
      </div>
    </DashboardLayout>
  );
} 