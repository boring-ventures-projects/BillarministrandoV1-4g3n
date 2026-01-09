'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { getUserProfile } from '@/services/userService';

interface UserProfile {
  id: string;
  email: string;
  role: string;
  company_id: string | null;
}

interface AuthContextType {
  session: Session | null;
  user: SupabaseUser | null;
  supabase: typeof supabase;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: any; needsVerification?: boolean }>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ success: boolean; error?: any }>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
  resendVerificationEmail: (email?: string) => Promise<{ success: boolean; error?: any }>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  supabase,
  loading: true,
  signIn: async () => ({ success: false }),
  signUp: async () => ({ success: false }),
  signOut: async () => {},
  refreshUser: async () => {},
  resendVerificationEmail: async () => ({ success: false }),
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    }).catch(error => {
      console.error('Session fetch error:', error);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes('Email not confirmed')) {
          return { success: false, needsVerification: true, error };
        }
        return { success: false, error };
      }

      if (data.session) {
        setSession(data.session);
        setUser(data.session.user);
      }

      return { success: true };
    } catch (error: any) {
      // Handle network connectivity errors
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        return { 
          success: false, 
          error: { 
            message: 'Network connectivity issue. Please check your internet connection and try again.' 
          } 
        };
      }
      
      return { success: false, error: { message: error?.message || 'An unknown error occurred' } };
    }
  };

  const signUp = async (email: string, password: string, fullName?: string) => {
    try {
      const options: any = {};
      
      if (fullName) {
        options.data = {
          full_name: fullName
        };
      }
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: fullName ? {
          data: {
            full_name: fullName
          }
        } : undefined
      });

      if (error) {
        return { success: false, error };
      }

      return { success: true };
    } catch (error: any) {
      // Handle network connectivity errors
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        return { 
          success: false, 
          error: { 
            message: 'Network connectivity issue. Please check your internet connection and try again. If the problem persists, the authentication service may be temporarily unavailable.' 
          } 
        };
      }
      
      return { success: false, error: { message: error?.message || 'An unknown error occurred' } };
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      setSession(null);
      setUser(null);
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const refreshUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setUser(session?.user ?? null);
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const resendVerificationEmail = async (email?: string) => {
    try {
      const emailToUse = email || user?.email || '';
      
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: emailToUse,
      });

      if (error) {
        return { success: false, error };
      }

      return { success: true };
    } catch (error: any) {
      // Handle network connectivity errors
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        return { 
          success: false, 
          error: { 
            message: 'Network connectivity issue. Please check your internet connection and try again.' 
          } 
        };
      }
      
      return { success: false, error: { message: error?.message || 'An unknown error occurred' } };
    }
  };

  const value = {
    session,
    user,
    supabase,
    loading,
    signIn,
    signUp,
    signOut,
    refreshUser,
    resendVerificationEmail,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useSupabase = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useSupabase must be used within an AuthProvider');
  }
  return context.supabase;
}; 