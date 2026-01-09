# Supabase Row Level Security Policies

This document outlines the Row Level Security (RLS) policies that should be implemented in the Supabase database for the Billiards Management System.

## Overview

Row Level Security (RLS) is used to restrict access to data based on the authenticated user. All tables should have RLS enabled and appropriate policies defined to ensure data isolation between different companies and proper role-based access.

## General Principles

1. SuperAdmins can access all data across all companies
2. Regular users (Admin, Seller, User) can only access data from their own company
3. Certain operations are restricted based on user role (Admin, Seller, User)

## Table-Specific Policies

### profiles Table

```sql
-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- SuperAdmin can view all profiles
CREATE POLICY "superadmin_view_all_profiles" ON profiles
  FOR SELECT
  USING (auth.jwt() ->> 'role' = 'SUPERADMIN');

-- Users can view profiles in their company
CREATE POLICY "users_view_company_profiles" ON profiles
  FOR SELECT
  USING (companyId IN (
    SELECT companyId 
    FROM profiles 
    WHERE userId = auth.uid()
  ));

-- Users can update their own profile
CREATE POLICY "users_update_own_profile" ON profiles
  FOR UPDATE
  USING (userId = auth.uid());

-- Admin can update profiles in their company
CREATE POLICY "admin_update_company_profiles" ON profiles
  FOR UPDATE
  USING (
    companyId IN (
      SELECT companyId 
      FROM profiles 
      WHERE userId = auth.uid() AND role = 'ADMIN'
    )
  );
```

### companies Table

```sql
-- Enable RLS
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;

-- SuperAdmin can manage all companies
CREATE POLICY "superadmin_manage_all_companies" ON companies
  FOR ALL
  USING (auth.jwt() ->> 'role' = 'SUPERADMIN');

-- Regular users can view their own company
CREATE POLICY "users_view_own_company" ON companies
  FOR SELECT
  USING (id IN (
    SELECT companyId 
    FROM profiles 
    WHERE userId = auth.uid()
  ));

-- Admins can update their own company
CREATE POLICY "admin_update_own_company" ON companies
  FOR UPDATE
  USING (
    id IN (
      SELECT companyId 
      FROM profiles 
      WHERE userId = auth.uid() AND role = 'ADMIN'
    )
  );
```

### tables Table

```sql
-- Enable RLS
ALTER TABLE tables ENABLE ROW LEVEL SECURITY;

-- SuperAdmin can manage all tables
CREATE POLICY "superadmin_manage_all_tables" ON tables
  FOR ALL
  USING (auth.jwt() ->> 'role' = 'SUPERADMIN');

-- Company users can view tables in their company
CREATE POLICY "users_view_company_tables" ON tables
  FOR SELECT
  USING (companyId IN (
    SELECT companyId 
    FROM profiles 
    WHERE userId = auth.uid()
  ));

-- Admin and Seller can create/update tables in their company
CREATE POLICY "admin_seller_manage_company_tables" ON tables
  FOR ALL
  USING (
    companyId IN (
      SELECT companyId 
      FROM profiles 
      WHERE userId = auth.uid() AND role IN ('ADMIN', 'SELLER')
    )
  );
```

### sessions Table

```sql
-- Enable RLS
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

-- SuperAdmin can manage all sessions
CREATE POLICY "superadmin_manage_all_sessions" ON sessions
  FOR ALL
  USING (auth.jwt() ->> 'role' = 'SUPERADMIN');

-- Company users can view sessions in their company
CREATE POLICY "users_view_company_sessions" ON sessions
  FOR SELECT
  USING (companyId IN (
    SELECT companyId 
    FROM profiles 
    WHERE userId = auth.uid()
  ));

-- Admin and Seller can create/update sessions in their company
CREATE POLICY "admin_seller_manage_company_sessions" ON sessions
  FOR ALL
  USING (
    companyId IN (
      SELECT companyId 
      FROM profiles 
      WHERE userId = auth.uid() AND role IN ('ADMIN', 'SELLER')
    )
  );
```

### products Table

```sql
-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- SuperAdmin can manage all products
CREATE POLICY "superadmin_manage_all_products" ON products
  FOR ALL
  USING (auth.jwt() ->> 'role' = 'SUPERADMIN');

-- Company users can view products in their company
CREATE POLICY "users_view_company_products" ON products
  FOR SELECT
  USING (companyId IN (
    SELECT companyId 
    FROM profiles 
    WHERE userId = auth.uid()
  ));

-- Admin can create/update/delete products in their company
CREATE POLICY "admin_manage_company_products" ON products
  FOR ALL
  USING (
    companyId IN (
      SELECT companyId 
      FROM profiles 
      WHERE userId = auth.uid() AND role = 'ADMIN'
    )
  );

-- Seller can view and use (but not modify) products
CREATE POLICY "seller_view_company_products" ON products
  FOR SELECT
  USING (
    companyId IN (
      SELECT companyId 
      FROM profiles 
      WHERE userId = auth.uid() AND role = 'SELLER'
    )
  );
```

## Implementation Steps

1. Enable RLS on all tables in Supabase dashboard (Table Editor > Configuration)
2. Create policies for each table using the SQL statements above (Table Editor > Policies)
3. Test the policies with different user roles to ensure they work as expected
4. Make sure the default policy for each table is set to deny all access

## Verifying RLS Policies

To verify that RLS policies are correctly applied:

1. Create test users with different roles
2. Sign in as each user and try to access, create, update, and delete records
3. Ensure users can only perform actions allowed by the policies
4. Check that users cannot access data from other companies

Remember that RLS policies are enforced on the database level, so they work regardless of how the data is accessed (API, direct database query, etc.). 