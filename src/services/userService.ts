import { supabase } from '@/lib/supabase/client';
import { Database } from '@/types/supabase';

export type UserProfile = {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  role: 'USER' | 'SELLER' | 'ADMIN' | 'SUPERADMIN';
  companyId: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError || !session) {
      console.error('Session error:', sessionError);
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', session.user.id)
      .single();

    if (profileError) {
      console.error('Profile fetch error:', profileError);
      return null;
    }

    if (!profile) {
      return null;
    }

    return {
      id: profile.id,
      userId: profile.user_id,
      firstName: profile.first_name,
      lastName: profile.last_name,
      role: profile.role as UserProfile['role'],
      companyId: profile.company_id,
      createdAt: new Date(profile.created_at),
      updatedAt: new Date(profile.updated_at)
    };
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }
} 