'use client';

import React, { createContext, useState, useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './auth-provider';
import { getUserProfile, UserProfile } from '@/services/userService';

type Company = {
  id: string;
  name: string;
  address?: string;
  phone?: string;
  logoUrl?: string;
};

type CompanyContextType = {
  selectedCompany: Company | null;
  setSelectedCompany: (company: Company | null) => void;
  loading: boolean;
};

const CompanyContext = createContext<CompanyContextType | null>(null);

export function CompanyProvider({ children }: { children: React.ReactNode }) {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const { user, session } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const loadUserProfile = async () => {
      if (user && session) {
        try {
          const profile = await getUserProfile();
          setUserProfile(profile);
        } catch (error) {
          console.error('Error loading user profile:', error);
        }
      }
    };

    loadUserProfile();
  }, [user, session]);

  useEffect(() => {
    const loadCompany = async () => {
      try {
        setLoading(true);
        
        // Check local storage for a saved company
        const savedCompany = localStorage.getItem('selectedCompany');
        
        if (savedCompany) {
          setSelectedCompany(JSON.parse(savedCompany));
        } else if (userProfile) {
          // For superadmins, redirect to company selection if no company selected
          if (userProfile.role === 'SUPERADMIN') {
            router.push('/select-company');
          } else if (userProfile.companyId) {
            // For regular users, load their company automatically
            // This would be fetched from the API in a real app
            const mockCompany: Company = {
              id: userProfile.companyId,
              name: 'Default Company',
              address: '123 Main St'
            };
            setSelectedCompany(mockCompany);
            localStorage.setItem('selectedCompany', JSON.stringify(mockCompany));
          }
        }
      } catch (error) {
        console.error('Error loading company:', error);
      } finally {
        setLoading(false);
      }
    };

    if (userProfile) {
      loadCompany();
    } else if (!user || !session) {
      setLoading(false);
    }
  }, [userProfile, user, session, router]);

  const handleSetSelectedCompany = (company: Company | null) => {
    setSelectedCompany(company);
    if (company) {
      localStorage.setItem('selectedCompany', JSON.stringify(company));
    } else {
      localStorage.removeItem('selectedCompany');
    }
  };

  return (
    <CompanyContext.Provider
      value={{
        selectedCompany,
        setSelectedCompany: handleSetSelectedCompany,
        loading,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}

export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
}; 