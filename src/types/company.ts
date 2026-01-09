export interface Company {
  id: string;
  name: string;
  address?: string;
  phone?: string;
  logoUrl?: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  SUPERADMIN = 'SUPERADMIN'
}

export interface CompanyContext {
  selectedCompany: Company | null;
  setSelectedCompany: (company: Company | null) => void;
  loading: boolean;
} 