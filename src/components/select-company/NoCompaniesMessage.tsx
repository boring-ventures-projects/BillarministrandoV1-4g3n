import React from 'react';
import { UserRole } from '@/types/company';
import { Building, Info } from 'lucide-react';

interface NoCompaniesMessageProps {
  userRole: UserRole;
}

export function NoCompaniesMessage({ userRole }: NoCompaniesMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-12 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/30">
        <Building className="h-12 w-12 text-blue-600 dark:text-blue-400" />
      </div>
      
      <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-gray-100">
        No Companies Available
      </h2>
      
      {userRole === UserRole.SUPERADMIN ? (
        <p className="mb-6 max-w-md text-gray-600 dark:text-gray-300">
          You don't have any companies in the system yet. Create your first company to get started.
        </p>
      ) : (
        <div className="mb-6 flex max-w-md flex-col space-y-4">
          <p className="text-gray-600 dark:text-gray-300">
            You don't have access to any companies right now.
          </p>
          <div className="flex items-start rounded-md bg-blue-50 p-4 dark:bg-blue-900/20">
            <Info className="mr-3 h-5 w-5 flex-shrink-0 text-blue-600 dark:text-blue-400" />
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Please contact your administrator to request access or create a new company.
            </p>
          </div>
        </div>
      )}
      
      {userRole === UserRole.SUPERADMIN && (
        <button 
          className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        >
          Create Company
        </button>
      )}
    </div>
  );
} 