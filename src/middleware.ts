import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/lib/supabase/config';

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     * - .well-known (well-known files)
     */
    '/((?!_next/static|_next/image|favicon.ico|public|.well-known).*)',
  ],
}

export async function middleware(request: NextRequest) {
  let response = NextResponse.next();

  const supabase = createMiddlewareClient({ 
    req: request, 
    res: response 
  }, {
    supabaseUrl: SUPABASE_URL,
    supabaseKey: SUPABASE_ANON_KEY
  });

  const { data: { session } } = await supabase.auth.getSession();
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Auth routes handling
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');
  
  if (!session && !isAuthRoute && pathname !== '/') {
    // Redirect unauthenticated users to login except for public routes
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (session && isAuthRoute) {
    // Redirect authenticated users away from auth routes
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Handle role-based redirections for authenticated users
  if (session) {
    // Get user profile with role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, companyId')
      .eq('userId', session.user.id)
      .single();

    if (profile) {
      // Redirect SUPERADMIN to company selection if no company selected
      if (profile.role === 'SUPERADMIN' && 
          pathname.startsWith('/dashboard') && 
          !profile.companyId && 
          !pathname.startsWith('/select-company')) {
        return NextResponse.redirect(new URL('/select-company', request.url));
      }

      // ADMIN, SELLER, USER must be tied to a company
      if (['ADMIN', 'SELLER', 'USER'].includes(profile.role) && 
          !profile.companyId && 
          pathname.startsWith('/dashboard')) {
        // No company assigned, redirect to error or notification page
        return NextResponse.redirect(new URL('/access-denied', request.url));
      }

      // Block access to company selection for non-SUPERADMIN
      if (profile.role !== 'SUPERADMIN' && pathname.startsWith('/select-company')) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }

      // Role-based access restrictions
      if (pathname.startsWith('/dashboard/admin') && !['ADMIN', 'SUPERADMIN'].includes(profile.role)) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }

      if (pathname.startsWith('/dashboard/companies') && profile.role !== 'SUPERADMIN') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }

      // SELLER and USER restrictions
      if (['USER', 'SELLER'].includes(profile.role)) {
        const restrictedPaths = [
          '/dashboard/finances',
          '/dashboard/maintenance',
          '/dashboard/activity',
          '/dashboard/inventory'
        ];
        
        const isRestricted = restrictedPaths.some(path => pathname.startsWith(path));
        
        if (isRestricted) {
          return NextResponse.redirect(new URL('/dashboard', request.url));
        }
      }

      // Additional USER restrictions
      if (profile.role === 'USER') {
        const userRestrictedPaths = [
          '/dashboard/tables',
          '/dashboard/pos'
        ];
        
        const isUserRestricted = userRestrictedPaths.some(path => pathname.startsWith(path));
        
        if (isUserRestricted) {
          return NextResponse.redirect(new URL('/dashboard', request.url));
        }
      }
    }
  }

  return response;
} 