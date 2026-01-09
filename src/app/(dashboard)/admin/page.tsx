'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/providers/auth-provider';
import { useCompany } from '@/providers/company-provider';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useRouter } from 'next/navigation';
import { getUserProfile, UserProfile } from '@/services/userService';

export default function AdminPage() {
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
          
          // Redirect if user doesn't have admin role
          if (userProfile && !['ADMIN', 'SUPERADMIN'].includes(userProfile.role)) {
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
      <div className="animate-pulse text-gray-500">Loading admin dashboard...</div>
    </div>;
  }

  if (!session || !user) {
    return <div className="flex h-screen items-center justify-center">
      <div className="text-gray-500">Please sign in to access admin panel</div>
    </div>;
  }

  if (!profile || !['ADMIN', 'SUPERADMIN'].includes(profile.role)) {
    return <div className="flex h-screen items-center justify-center">
      <div className="text-gray-500">You do not have permission to access this page</div>
    </div>;
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <p className="text-lg text-center py-8">User Management Coming Soon</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">This page will allow you to manage users, assign roles, and control access to your company.</p>
        </div>
      </div>
    </DashboardLayout>
  );
} 