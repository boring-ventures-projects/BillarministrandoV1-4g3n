'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/providers/auth-provider';
import { useCompany } from '@/providers/company-provider';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

export default function MaintenancePage() {
  const { user, session, loading } = useAuth();
  const { selectedCompany, loading: companyLoading } = useCompany();

  if (loading || companyLoading) {
    return <div className="flex h-screen items-center justify-center">
      <div className="animate-pulse text-gray-500">Loading maintenance...</div>
    </div>;
  }

  if (!session || !user) {
    return <div className="flex h-screen items-center justify-center">
      <div className="text-gray-500">Please sign in to access maintenance</div>
    </div>;
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Maintenance</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <p className="text-lg text-center py-8">Table Maintenance System Coming Soon</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">This page will allow you to schedule maintenance, track repairs, and manage equipment service.</p>
        </div>
      </div>
    </DashboardLayout>
  );
} 