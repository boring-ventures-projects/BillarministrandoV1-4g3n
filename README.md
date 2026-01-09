# Billiards Management System

A complete management solution for pool halls and billiard clubs. This multi-tenant application allows billiard business owners to manage tables, track sessions, sell products, and gain insights into business performance.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, TailwindCSS, shadcn/ui
- **Backend:** Supabase (Auth, Storage), PostgreSQL
- **ORM:** Prisma
- **State Management:** React Context + TanStack Query
- **Validation:** Zod

## Features

- Multi-tenant architecture supporting multiple companies
- Role-based access control (SUPERADMIN, ADMIN, SELLER, USER)
- Real-time table management
- Point-of-sale system
- Financial reporting and analytics
- User and company management
- Responsive design for all devices

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Supabase account

### Environment Setup

1. Clone the repository

```bash
git clone https://github.com/your-username/billiards-management.git
cd billiards-management
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env.local` file with the following variables:

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_JWT_SECRET=your-supabase-jwt-secret

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/billiards_manager
```

4. Set up the database

```bash
npx prisma migrate dev
```

5. Run the development server

```bash
npm run dev
```

The application will be available at http://localhost:3000

## Project Structure

```
billiards-management/
├── prisma/                 # Database schema and migrations
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── (auth)/         # Authentication pages
│   │   ├── (dashboard)/    # Dashboard pages by role
│   │   ├── (select-company)/ # Company selection for SuperAdmins
│   │   ├── api/            # API endpoints
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Landing page
│   ├── components/         # React components
│   ├── context/            # Context providers
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Utility functions
│   │   └── supabase/       # Supabase clients
│   ├── middleware.ts       # Auth middleware
│   ├── providers/          # Provider wrappers
│   └── types/              # TypeScript type definitions
```

## Authentication Flow

1. Users sign in via Supabase Auth
2. SuperAdmins are redirected to the company selection page
3. Regular users are automatically directed to their company dashboard

## Deployment

The application can be deployed on Vercel or any other Next.js compatible hosting service.

## License

This project is licensed under the MIT License - see the LICENSE file for details. 