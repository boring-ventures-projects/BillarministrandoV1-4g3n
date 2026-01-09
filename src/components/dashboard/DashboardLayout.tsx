'use client';

import React, { ReactNode, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/providers/auth-provider';
import { useCompany } from '@/providers/company-provider';
import { UserRole } from '@/types/user';
import { getUserProfile, UserProfile } from '@/services/userService';
import {
  LayoutDashboard,
  GanttChart,
  ShoppingCart,
  Calendar,
  Package,
  LineChart,
  Wrench,
  History,
  Settings,
  Users,
  Building,
  Menu,
  X,
  LogOut,
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: <LayoutDashboard size={20} aria-hidden="true" />,
    roles: [UserRole.USER, UserRole.SELLER, UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Tables',
    href: '/dashboard/tables',
    icon: <GanttChart size={20} aria-hidden="true" />,
    roles: [UserRole.SELLER, UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'POS',
    href: '/dashboard/pos',
    icon: <ShoppingCart size={20} aria-hidden="true" />,
    roles: [UserRole.SELLER, UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Reservations',
    href: '/dashboard/reservations',
    icon: <Calendar size={20} aria-hidden="true" />,
    roles: [UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Inventory',
    href: '/dashboard/inventory',
    icon: <Package size={20} aria-hidden="true" />,
    roles: [UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Finances',
    href: '/dashboard/finances',
    icon: <LineChart size={20} aria-hidden="true" />,
    roles: [UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Maintenance',
    href: '/dashboard/maintenance',
    icon: <Wrench size={20} aria-hidden="true" />,
    roles: [UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Activity',
    href: '/dashboard/activity',
    icon: <History size={20} aria-hidden="true" />,
    roles: [UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Settings',
    href: '/dashboard/settings',
    icon: <Settings size={20} aria-hidden="true" />,
    roles: [UserRole.USER, UserRole.SELLER, UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Admin',
    href: '/dashboard/admin',
    icon: <Users size={20} aria-hidden="true" />,
    roles: [UserRole.ADMIN, UserRole.SUPERADMIN],
  },
  {
    title: 'Companies',
    href: '/dashboard/companies',
    icon: <Building size={20} aria-hidden="true" />,
    roles: [UserRole.SUPERADMIN],
  },
];

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, session, signOut } = useAuth();
  const { selectedCompany } = useCompany();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      if (user && session) {
        try {
          const userProfile = await getUserProfile();
          setProfile(userProfile);
        } catch (error) {
          console.error('Error loading profile:', error);
        } finally {
          setProfileLoading(false);
        }
      }
    }
    
    loadProfile();
  }, [user, session]);

  if (!user || !session || profileLoading || !profile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(profile.role as UserRole)
  );

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Mobile sidebar toggle */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-white dark:bg-gray-800 rounded-md shadow hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-expanded={sidebarOpen}
          aria-controls="mobile-sidebar"
          aria-label="Toggle sidebar menu"
        >
          {sidebarOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        id="mobile-sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-900 dark:bg-gray-800 text-white transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-gray-800 dark:border-gray-700">
          <h1 className="text-2xl font-bold">Billiards Manager</h1>
          {selectedCompany && (
            <p className="text-gray-400 text-sm mt-1">{selectedCompany.name}</p>
          )}
        </div>

        <nav className="mt-6" aria-label="Main Navigation">
          <ul className="space-y-1">
            {filteredNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center py-3 px-6 hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors ${
                    pathname === item.href ? 'bg-gray-800 dark:bg-gray-700 border-l-4 border-blue-500' : ''
                  }`}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  <span className="mr-3">{item.icon}</span>
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 w-full border-t border-gray-800 dark:border-gray-700 p-4">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-gray-700 dark:bg-gray-600 flex items-center justify-center mr-3 text-white">
              {profile.firstName[0]}
              {profile.lastName[0]}
            </div>
            <div>
              <p className="font-medium">
                {profile.firstName} {profile.lastName}
              </p>
              <p className="text-gray-400 text-sm">{profile.role}</p>
            </div>
          </div>
          
          <button
            type="button"
            onClick={() => signOut()}
            className="w-full py-2 px-4 bg-red-600 text-white rounded flex items-center justify-center hover:bg-red-700 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            <LogOut size={18} className="mr-2" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-64 overflow-hidden">
        <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8 pb-10">
          {children}
        </div>
      </main>
    </div>
  );
} 