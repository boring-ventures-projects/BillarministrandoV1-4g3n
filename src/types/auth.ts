import { User } from './user';

export type AuthUser = {
  id: string;
  email: string;
  profile: {
    firstName: string;
    lastName: string;
    role: string;
    companyId?: string;
  };
};

export type Session = {
  user: AuthUser;
};

export type AuthContextType = {
  user: AuthUser | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: any }>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}; 