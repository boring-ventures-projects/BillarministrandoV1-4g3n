import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthUser } from '@/types/user';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any } | undefined>;
  signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<{ error: any } | undefined>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for active session on mount
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        // Fetch user profile data
        const { data, error } = await supabase
          .from('profiles')
          .select('*, users(*)')
          .eq('userId', session.user.id)
          .single();

        if (data && !error) {
          setUser({
            id: session.user.id,
            email: session.user.email!,
            profile: {
              id: data.id,
              userId: data.userId,
              firstName: data.firstName,
              lastName: data.lastName,
              role: data.role,
              companyId: data.companyId,
              createdAt: data.createdAt,
              updatedAt: data.updatedAt,
            },
            createdAt: session.user.created_at!,
            updatedAt: new Date().toISOString(),
          });
        }
      }
      
      setLoading(false);
    };

    getSession();

    // Set up auth state change listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          // Fetch user profile data when signed in
          const { data, error } = await supabase
            .from('profiles')
            .select('*, users(*)')
            .eq('userId', session.user.id)
            .single();

          if (data && !error) {
            setUser({
              id: session.user.id,
              email: session.user.email!,
              profile: {
                id: data.id,
                userId: data.userId,
                firstName: data.firstName,
                lastName: data.lastName,
                role: data.role,
                companyId: data.companyId,
                createdAt: data.createdAt,
                updatedAt: data.updatedAt,
              },
              createdAt: session.user.created_at!,
              updatedAt: new Date().toISOString(),
            });
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          router.push('/login');
        }
      }
    );

    // Cleanup subscription on unmount
    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { error };
      }
    } catch (error) {
      return { error };
    }
  };

  const signUp = async (email: string, password: string, firstName: string, lastName: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            firstName,
            lastName,
          },
        },
      });

      if (error) {
        return { error };
      }

      if (data.user) {
        // Create profile for the new user
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            userId: data.user.id,
            firstName,
            lastName,
            role: 'USER', // Default role
          });

        if (profileError) {
          return { error: profileError };
        }
      }
    } catch (error) {
      return { error };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push('/login');
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
} 