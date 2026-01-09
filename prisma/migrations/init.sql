-- Create enum types
CREATE TYPE "UserRole" AS ENUM ('USER', 'SELLER', 'ADMIN', 'SUPERADMIN');
CREATE TYPE "TableType" AS ENUM ('POOL', 'SNOOKER', 'CAROM');
CREATE TYPE "TableStatus" AS ENUM ('AVAILABLE', 'OCCUPIED', 'MAINTENANCE', 'RESERVED');
CREATE TYPE "SessionStatus" AS ENUM ('ACTIVE', 'CLOSED');

-- Create User table
CREATE TABLE "User" (
  "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
  "email" TEXT NOT NULL,
  "password" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- Create unique index on email
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- Create Company table
CREATE TABLE "Company" (
  "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
  "name" TEXT NOT NULL,
  "address" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "logoUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- Create Profile table
CREATE TABLE "Profile" (
  "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
  "userId" UUID NOT NULL,
  "firstName" TEXT NOT NULL,
  "lastName" TEXT NOT NULL,
  "role" "UserRole" NOT NULL DEFAULT 'USER',
  "companyId" UUID,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "Profile_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "Profile_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- Create unique index on userId
CREATE UNIQUE INDEX "Profile_userId_key" ON "Profile"("userId");

-- Create Table table
CREATE TABLE "Table" (
  "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
  "number" INTEGER NOT NULL,
  "name" TEXT NOT NULL,
  "type" "TableType" NOT NULL,
  "status" "TableStatus" NOT NULL DEFAULT 'AVAILABLE',
  "hourlyRate" DECIMAL(10,2) NOT NULL,
  "companyId" UUID NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "Table_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Table_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Create Session table
CREATE TABLE "Session" (
  "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
  "tableId" UUID NOT NULL,
  "companyId" UUID NOT NULL,
  "startTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "endTime" TIMESTAMP(3),
  "amount" DECIMAL(10,2) NOT NULL,
  "status" "SessionStatus" NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "Session_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Session_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "Table"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "Session_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Create Product table
CREATE TABLE "Product" (
  "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
  "name" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "price" DECIMAL(10,2) NOT NULL,
  "companyId" UUID NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "Product_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Product_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Enable RLS on all tables
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Profile" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Company" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Table" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Product" ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for User table
CREATE POLICY "users_can_view_own_user" ON "User"
  FOR SELECT
  USING (id = auth.uid());

-- Create RLS policies for Profile table
CREATE POLICY "superadmin_view_all_profiles" ON "Profile"
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'SUPERADMIN'
    )
  );

CREATE POLICY "users_view_company_profiles" ON "Profile"
  FOR SELECT
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid()
    )
  );

CREATE POLICY "users_update_own_profile" ON "Profile"
  FOR UPDATE
  USING ("userId" = auth.uid());

CREATE POLICY "admin_update_company_profiles" ON "Profile"
  FOR UPDATE
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'ADMIN'
    )
  );

-- Create RLS policies for Company table
CREATE POLICY "superadmin_manage_all_companies" ON "Company"
  FOR ALL
  USING (
    EXISTS (
      SELECT 1
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'SUPERADMIN'
    )
  );

CREATE POLICY "users_view_own_company" ON "Company"
  FOR SELECT
  USING (
    id IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid()
    )
  );

CREATE POLICY "admin_update_own_company" ON "Company"
  FOR UPDATE
  USING (
    id IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'ADMIN'
    )
  );

-- Create RLS policies for Table table
CREATE POLICY "superadmin_manage_all_tables" ON "Table"
  FOR ALL
  USING (
    EXISTS (
      SELECT 1
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'SUPERADMIN'
    )
  );

CREATE POLICY "users_view_company_tables" ON "Table"
  FOR SELECT
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid()
    )
  );

CREATE POLICY "admin_seller_manage_company_tables" ON "Table"
  FOR ALL
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" IN ('ADMIN', 'SELLER')
    )
  );

-- Create RLS policies for Session table
CREATE POLICY "superadmin_manage_all_sessions" ON "Session"
  FOR ALL
  USING (
    EXISTS (
      SELECT 1
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'SUPERADMIN'
    )
  );

CREATE POLICY "users_view_company_sessions" ON "Session"
  FOR SELECT
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid()
    )
  );

CREATE POLICY "admin_seller_manage_company_sessions" ON "Session"
  FOR ALL
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" IN ('ADMIN', 'SELLER')
    )
  );

-- Create RLS policies for Product table
CREATE POLICY "superadmin_manage_all_products" ON "Product"
  FOR ALL
  USING (
    EXISTS (
      SELECT 1
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'SUPERADMIN'
    )
  );

CREATE POLICY "users_view_company_products" ON "Product"
  FOR SELECT
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid()
    )
  );

CREATE POLICY "admin_manage_company_products" ON "Product"
  FOR ALL
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'ADMIN'
    )
  );

CREATE POLICY "seller_view_company_products" ON "Product"
  FOR SELECT
  USING (
    "companyId" IN (
      SELECT "companyId"
      FROM "Profile"
      WHERE "userId" = auth.uid() AND "role" = 'SELLER'
    )
  ); 