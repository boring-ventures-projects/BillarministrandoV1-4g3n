# Supabase Authentication and Security Setup

## Email Verification Requirements

All users must verify their email address before accessing the system. This is enforced through:
1. Supabase Authentication Settings
2. Row Level Security (RLS) Policies

### Supabase Dashboard Configuration

1. Enable Email Confirmations:
   - Go to Supabase Dashboard → Authentication → Settings
   - Enable "Email Confirmations"
   - Configure email templates if needed

### Database Security Policies

The SQL migration file `20240320_email_verification_policies.sql` implements:

1. Row Level Security (RLS) for User and Profile tables
2. Policies that restrict access to email-verified users only
3. CRUD operation policies for both tables
4. Special access policies for superadmins

### Policy Details

1. **Select Operations**:
   - Users can only access their own data
   - Email must be confirmed (email_confirmed_at IS NOT NULL)

2. **Insert/Update/Delete Operations**:
   - Users can only modify their own data
   - Email verification required
   - Superadmins have full access

### Testing Email Verification

1. Register a new user
2. Check email for verification link
3. Click verification link
4. Attempt to access protected resources
   - Should fail before verification
   - Should succeed after verification

### Superadmin Access

Superadmins bypass email verification checks to ensure system administration is not blocked. This is controlled by checking the user's role in `raw_user_meta_data`.

## Implementation Notes

1. The auth provider checks for email verification during login
2. Unverified users are redirected to a verification notice page
3. Users can request verification email resend
4. Database policies provide an additional security layer

## Troubleshooting

If users cannot access their data:
1. Verify email confirmation status in auth.users table
2. Check user role in raw_user_meta_data
3. Ensure policies are properly applied
4. Review auth provider implementation 