'use client';

export const dynamic = 'force-dynamic';
export const runtime = 'edge';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import type { AuthUser } from '@/types/auth';
import type { Company } from '@/types/company';
import { useAuth } from '@/providers/auth-provider';
import { useCompany } from '@/providers/company-provider';

// Client component that uses the auth context
function DashboardContent() {
  const { user, session, loading } = useAuth();
  const { selectedCompany, loading: companyLoading } = useCompany();
  
  const [stats, setStats] = useState({
    revenue: 0,
    activeSessions: 0,
    availableTables: 0
  });

  useEffect(() => {
    // In a real app, we would fetch this data from the API
    if (selectedCompany) {
      setStats({
        revenue: 1250,
        activeSessions: 3,
        availableTables: 7
      });
    }
  }, [selectedCompany]);

  if (loading || companyLoading) {
    return <div className="flex h-screen items-center justify-center">
      <div className="animate-pulse text-gray-500">Loading dashboard...</div>
    </div>;
  }

  if (!session || !user) {
    return <div className="flex h-screen items-center justify-center">
      <div className="text-gray-500">Please sign in to access the dashboard</div>
    </div>;
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-gray-500 dark:text-gray-400 text-sm uppercase mb-2">Revenue Today</h2>
            <p className="text-3xl font-bold">${stats.revenue}</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-gray-500 dark:text-gray-400 text-sm uppercase mb-2">Active Sessions</h2>
            <p className="text-3xl font-bold">{stats.activeSessions}</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-gray-500 dark:text-gray-400 text-sm uppercase mb-2">Available Tables</h2>
            <p className="text-3xl font-bold">{stats.availableTables}</p>
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="border-b pb-3">
              <p className="font-medium">Table #3 session started</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">10 minutes ago</p>
            </div>
            <div className="border-b pb-3">
              <p className="font-medium">Payment received for Table #1</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">25 minutes ago</p>
            </div>
            <div className="border-b pb-3">
              <p className="font-medium">Table #5 maintenance completed</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">1 hour ago</p>
            </div>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
              New Session
            </button>
            <button className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700">
              New Order
            </button>
            <button className="bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700">
              View Reports
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

// Main component that safely renders the dashboard
export default function DashboardPage() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  if (!isMounted) {
    // Return a loading state or skeleton when server-side rendering
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 shadow-md rounded-lg text-center">
          <h1 className="text-xl">Loading...</h1>
        </div>
      </div>
    );
  }
  
  return <DashboardContent />;
} 