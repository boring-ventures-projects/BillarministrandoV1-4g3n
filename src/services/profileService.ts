import { supabase } from '@/lib/supabase/client';
import { UserRole } from '@prisma/client';

export async function createProfile(
  fullName: string,
  role: UserRole = UserRole.USER // Default to USER role
) {
  try {
    const { data: authUser } = await supabase.auth.getUser();

    if (!authUser || !authUser.user?.id) {
      throw new Error('User not authenticated');
    }

    const names = fullName.split(' ');
    const firstName = names[0];
    const lastName = names.slice(1).join(' ');

    // First, try to fetch existing profile
    const { data: existingProfile, error: fetchError } = await supabase
      .from('Profile')
      .select('*')
      .eq('userId', authUser.user.id)
      .single();

    if (existingProfile) {
      return existingProfile;
    }

    // If no profile exists, create one
    const { data, error } = await supabase
      .from('Profile')
      .insert({
        userId: authUser.user.id,
        firstName,
        lastName,
        role,
        companyId: null,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating profile:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Unexpected error in createProfile:', error);
    throw error;
  }
}

export async function assignCompanyToProfile(profileId: string, companyId: string) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('Not authenticated');
  }

  // Check if the current user is a superadmin
  const { data: currentUserProfile } = await supabase
    .from('Profile')
    .select('role')
    .eq('userId', user.id)
    .single();

  if (!currentUserProfile || currentUserProfile.role !== UserRole.SUPERADMIN) {
    throw new Error('Only superadmins can assign companies');
  }

  const { data, error } = await supabase
    .from('Profile')
    .update({ companyId })
    .eq('id', profileId)
    .select()
    .single();

  if (error) {
    console.error('Error assigning company:', error);
    throw error;
  }

  return data;
}

export async function updateUserRole(profileId: string, newRole: UserRole) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('Not authenticated');
  }

  // Check if the current user is a superadmin
  const { data: currentUserProfile } = await supabase
    .from('Profile')
    .select('role')
    .eq('userId', user.id)
    .single();

  if (!currentUserProfile || currentUserProfile.role !== UserRole.SUPERADMIN) {
    throw new Error('Only superadmins can update roles');
  }

  const { data, error } = await supabase
    .from('Profile')
    .update({ role: newRole })
    .eq('id', profileId)
    .select()
    .single();

  if (error) {
    console.error('Error updating role:', error);
    throw error;
  }

  return data;
}

export async function createProfileIfMissing() {
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (!user) {
      console.error("No user found", userError);
      return null;
    }

    // First, try to fetch the profile
    const { data: existingProfile, error: fetchError } = await supabase
      .from('Profile')
      .select('*')
      .eq('userId', user.id)
      .single();

    if (existingProfile) {
      return existingProfile;
    }

    // If no profile exists, create one with minimal required fields
    const profileData = {
      userId: user.id,
      firstName: user.user_metadata?.first_name || '',
      lastName: user.user_metadata?.last_name || '',
      role: UserRole.USER,
      companyId: null
    };

    const { data: newProfile, error: insertError } = await supabase
      .from('Profile')
      .insert([profileData])
      .select('*')
      .single();

    if (insertError) {
      console.error("Error creating profile:", insertError);
      // If we get a 403 or 42501, it might be because the trigger already created the profile
      if (insertError.code === '42501' || insertError.code === '403') {
        // Try fetching one more time
        const { data: retryProfile, error: retryError } = await supabase
          .from('Profile')
          .select('*')
          .eq('userId', user.id)
          .single();

        if (retryProfile) {
          return retryProfile;
        }
        console.error("Retry fetch failed:", retryError);
      }
      return null;
    }

    return newProfile;
  } catch (error) {
    console.error("Unexpected error in createProfileIfMissing:", error);
    return null;
  }
}

export async function getProfile() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return null;
    }

    const { data: profile, error } = await supabase
      .from('Profile')
      .select('*')
      .eq('userId', user.id)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return null;
    }

    return profile;
  } catch (error) {
    console.error("Unexpected error in getProfile:", error);
    return null;
  }
}

// Helper function to check if user is assigned to a company
export function isUserAssignedToCompany(profile: any) {
  return profile?.companyId !== null;
}

// Helper function to check if user is a superadmin
export function isSuperAdmin(profile: any) {
  return profile?.role === UserRole.SUPERADMIN;
}

// Helper function to update profile
export async function updateProfile(updates: Partial<any>) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return null;
    }

    const { data: profile, error } = await supabase
      .from('Profile')
      .update(updates)
      .eq('userId', user.id)
      .select('*')
      .single();

    if (error) {
      console.error("Error updating profile:", error);
      return null;
    }

    return profile;
  } catch (error) {
    console.error("Unexpected error in updateProfile:", error);
    return null;
  }
} 