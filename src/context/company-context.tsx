import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Company, CompanyContext as CompanyContextType } from '@/types/company';
import { useAuth } from './auth-context';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { UserRole } from '@/types/user';

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export function CompanyProvider({ children }: { children: ReactNode }) {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const loadCompany = async () => {
      setLoading(true);
      
      // For SuperAdmin, try to get company from localStorage
      if (user.profile.role === UserRole.SUPERADMIN) {
        const storedCompanyJson = localStorage.getItem('selectedCompany');
        if (storedCompanyJson) {
          try {
            const company = JSON.parse(storedCompanyJson);
            setSelectedCompany(company);
            setLoading(false);
            return;
          } catch (e) {
            // Invalid JSON, will continue to fetch from DB
            localStorage.removeItem('selectedCompany');
          }
        }
        
        // No company selected yet for SuperAdmin
        setSelectedCompany(null);
        setLoading(false);
        
        // Redirect to select company page if trying to access dashboard
        const path = window.location.pathname;
        if (path.startsWith('/dashboard')) {
          router.push('/select-company');
        }
      } 
      // For regular users, get their company from their profile
      else if (user.profile.companyId) {
        const { data, error } = await supabase
          .from('companies')
          .select('*')
          .eq('id', user.profile.companyId)
          .single();
        
        if (data && !error) {
          setSelectedCompany(data);
        }
        setLoading(false);
      } else {
        setLoading(false);
      }
    };

    loadCompany();
  }, [user, router]);

  const updateSelectedCompany = (company: Company | null) => {
    setSelectedCompany(company);
    
    if (company) {
      localStorage.setItem('selectedCompany', JSON.stringify(company));
    } else {
      localStorage.removeItem('selectedCompany');
    }
  };

  const value = {
    selectedCompany,
    setSelectedCompany: updateSelectedCompany,
    loading,
  };

  return <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>;
}

export function useCompany() {
  const context = useContext(CompanyContext);
  if (context === undefined) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
} 