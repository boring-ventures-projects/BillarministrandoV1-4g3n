-- Enable Row Level Security
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Profile" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "only_confirmed_users_can_access_user" ON "User";
DROP POLICY IF EXISTS "only_confirmed_users_can_access_profile" ON "Profile";

-- User Table: Allow only authenticated and email confirmed users
CREATE POLICY "only_confirmed_users_can_access_user" ON "User"
  FOR SELECT
  USING (
    auth.uid() = id
    AND auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND email_confirmed_at IS NOT NULL
    )
  );

-- Profile Table: Allow only authenticated and email confirmed users
CREATE POLICY "only_confirmed_users_can_access_profile" ON "Profile"
  FOR SELECT
  USING (
    userId = auth.uid()
    AND auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND email_confirmed_at IS NOT NULL
    )
  );

-- Add additional policies for INSERT, UPDATE, and DELETE operations
CREATE POLICY "users_can_insert_own_profile" ON "Profile"
  FOR INSERT
  WITH CHECK (
    userId = auth.uid()
    AND auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND email_confirmed_at IS NOT NULL
    )
  );

CREATE POLICY "users_can_update_own_profile" ON "Profile"
  FOR UPDATE
  USING (
    userId = auth.uid()
    AND auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND email_confirmed_at IS NOT NULL
    )
  );

CREATE POLICY "users_can_delete_own_profile" ON "Profile"
  FOR DELETE
  USING (
    userId = auth.uid()
    AND auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND email_confirmed_at IS NOT NULL
    )
  );

-- Add similar policies for the User table
CREATE POLICY "users_can_update_own_user" ON "User"
  FOR UPDATE
  USING (
    id = auth.uid()
    AND auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND email_confirmed_at IS NOT NULL
    )
  );

CREATE POLICY "users_can_delete_own_user" ON "User"
  FOR DELETE
  USING (
    id = auth.uid()
    AND auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND email_confirmed_at IS NOT NULL
    )
  );

-- Allow superadmins to bypass email verification check
CREATE POLICY "superadmin_full_access_user" ON "User"
  FOR ALL
  USING (
    auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND raw_user_meta_data->>'role' = 'SUPERADMIN'
    )
  );

CREATE POLICY "superadmin_full_access_profile" ON "Profile"
  FOR ALL
  USING (
    auth.email() IN (
      SELECT email
      FROM auth.users
      WHERE id = auth.uid()
        AND raw_user_meta_data->>'role' = 'SUPERADMIN'
    )
  ); 