# Billiards Management System - Deployment Guide

This guide outlines the steps needed to deploy the Billiards Management System to production using Vercel and Supabase.

## Prerequisites

- Vercel account
- Supabase account with a project set up
- Git repository with the project code

## Environment Variables

The following environment variables must be set in Vercel:

```
# Supabase Project URL
NEXT_PUBLIC_SUPABASE_URL=https://acoudlbqtlgeucibhrpy.supabase.co

# Supabase Public (Anon) Key - Safe for client usage
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFjb3VkbGJxdGxnZXVjaWJocnB5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU3MjI3MjQsImV4cCI6MjA2MTI5ODcyNH0.DPyFpXsLZOPKFhO2N8bOnIsfAzDdvOueeO32pOs0Y_k

# Supabase Service Role Key - Private, for server-side use only
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFjb3VkbGJxdGxnZXVjaWJocnB5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0NTcyMjcyNCwiZXhwIjoyMDYxMjk4NzI0fQ.6_eSy7cyKWHMEfHU_5__vXolosNxkJYe4TyWx4fpDZI

# Prisma DB Connection URL via PgBouncer (recommended for production)
DATABASE_URL="postgresql://postgres:S@lamangreat123@aws-0-us-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Prisma Direct Connection URL (for migrations)
DIRECT_URL="postgresql://postgres:S@lamangreat123@db.acoudlbqtlgeucibhrpy.supabase.co:5432/postgres"
```

## Database Setup

1. Connect to the Supabase PostgreSQL database using a SQL client
2. Execute the SQL schema in `prisma/migrations/init.sql` to create all tables and RLS policies
3. Verify the tables and policies are created correctly

## Supabase Configuration

### Authentication Setup

1. Enable Email/Password authentication in Supabase Auth settings
2. Configure Site URL and Redirect URLs to match your Vercel deployment
3. Customize email templates if desired

### RLS Policies

Ensure all the Row Level Security policies outlined in `supabase-rls-policies.md` are correctly implemented:

1. Enable RLS on all tables
2. Create the appropriate policies for each table based on user roles
3. Test policies with users of different roles

## Vercel Deployment

1. Connect your Git repository to Vercel
2. Set the environment variables as listed above
3. Configure the build settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Node.js Version: 18.x (or latest LTS)

4. Deploy the project

## Post-Deployment Tasks

1. Create a SuperAdmin user:
   - Register a user through the UI
   - Connect to the database and update the profile role to SUPERADMIN:
   ```sql
   UPDATE "Profile"
   SET role = 'SUPERADMIN'
   WHERE "userId" = 'your-user-id';
   ```

2. Create a test company through the SuperAdmin interface
3. Test all role-based access:
   - Create users with different roles (Admin, Seller, User)
   - Verify they have the correct access levels
   - Verify data isolation between companies

## Performance Optimization

1. Configure automatic database backups in Supabase
2. Set up a monitoring solution for your Vercel deployment
3. Consider adding a Content Delivery Network (CDN) for static assets

## Security Considerations

1. Regularly rotate Supabase keys
2. Implement rate limiting for authentication endpoints
3. Follow security best practices for Next.js applications

## Troubleshooting

- If migrations fail, use the manual SQL script in `prisma/migrations/init.sql`
- For authentication issues, check Supabase Auth logs
- For deployment issues, check Vercel build logs 