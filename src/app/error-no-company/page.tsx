'use client';

import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function ErrorNoCompany() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
            No Company Assigned
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Your account is not associated with any company. Please contact your administrator to be assigned to a company.
          </p>
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/login"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300"
          >
            Return to Login
          </Link>
        </div>
      </div>
    </div>
  );
} 