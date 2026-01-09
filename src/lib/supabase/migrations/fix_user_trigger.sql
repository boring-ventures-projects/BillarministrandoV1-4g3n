-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Update the function to handle new user creation with better error handling
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  first_name TEXT;
  last_name TEXT;
  full_name TEXT;
BEGIN
  -- Extract name information from metadata
  full_name := COALESCE(NEW.raw_user_meta_data->>'full_name', '');
  
  -- Try to split full name into first and last name
  IF full_name <> '' THEN 
    first_name := split_part(full_name, ' ', 1);
    last_name := substring(full_name from (length(first_name) + 2));
  ELSE
    first_name := COALESCE(NEW.raw_user_meta_data->>'first_name', '');
    last_name := COALESCE(NEW.raw_user_meta_data->>'last_name', '');
    
    -- If still empty, use email as fallback
    IF first_name = '' THEN
      first_name := split_part(NEW.email, '@', 1);
    END IF;
  END IF;

  -- Log the attempt for debugging
  RAISE LOG 'Creating profile for user %: first_name=%, last_name=%', NEW.id, first_name, last_name;
  
  -- Make the insert with proper error handling
  BEGIN
    INSERT INTO public.profiles (user_id, first_name, last_name)
    VALUES (
      NEW.id,
      first_name,
      last_name
    );
  EXCEPTION WHEN OTHERS THEN
    RAISE LOG 'Error creating profile for user %: %', NEW.id, SQLERRM;
    -- Continue processing even if insert fails
    -- We don't want to prevent user creation if profile creation fails
  END;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate the trigger
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Verify profiles table structure
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'profiles';

-- Verify existing profiles
SELECT * FROM public.profiles LIMIT 5; 