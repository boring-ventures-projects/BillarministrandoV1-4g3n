'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Building, AlertCircle } from 'lucide-react';
import { CompanyCard } from '@/components/select-company/CompanyCard';
import { Company, UserRole } from '@/types/company';

export default function SelectCompanyPage() {
  const router = useRouter();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [userLoading, setUserLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        setUserLoading(true);
        // Replace with your actual API call
        const response = await fetch('/api/user');
        const data = await response.json();
        
        setUserRole(data.role);
      } catch (error) {
        console.error('Error fetching user:', error);
        setError('Failed to load user information');
      } finally {
        setUserLoading(false);
      }
    }

    async function fetchCompanies() {
      try {
        setLoading(true);
        // Replace with your actual API call
        const response = await fetch('/api/companies');
        const data = await response.json();
        
        setCompanies(data);
      } catch (error) {
        console.error('Error fetching companies:', error);
        setError('Failed to load companies');
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
    fetchCompanies();
  }, []);

  const handleSelectCompany = (company: Company) => {
    // Set company in local storage or context
    localStorage.setItem('selectedCompany', JSON.stringify(company));
    
    // Redirect to dashboard
    router.push('/dashboard');
  };

  if (userLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
        <p className="text-gray-600 dark:text-gray-400">Loading user information...</p>
      </div>
    );
  }

  // If user is not a SUPERADMIN and has no companies, show access denied
  if (userRole !== UserRole.SUPERADMIN && (companies.length === 0 && !loading)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="p-6 max-w-md w-full bg-white dark:bg-gray-800 shadow-md rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-center mb-4">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h1 className="text-xl font-bold text-center text-gray-900 dark:text-gray-100 mb-2">
            No Access
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-center">
            You don&apos;t have access to any companies. Please contact your administrator.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Select a Company
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Choose a company to continue to the dashboard
        </p>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Loading companies...</p>
          </div>
        ) : error ? (
          <div className="p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-center">
            <AlertCircle className="h-6 w-6 text-red-500 mx-auto mb-2" />
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        ) : companies.length === 0 ? (
          <div className="p-6 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-center">
            <Building className="h-6 w-6 text-gray-500 mx-auto mb-2" />
            <p className="text-gray-600 dark:text-gray-400">No companies found</p>
            {userRole === UserRole.SUPERADMIN && (
              <button 
                onClick={() => router.push('/admin/companies/new')}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
              >
                Create Company
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <CompanyCard 
                key={company.id}
                company={company}
                onClick={() => handleSelectCompany(company)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 