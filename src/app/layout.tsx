'use client';

import './globals.css';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/providers/theme-provider';
import { CompanyProvider } from '@/providers/company-provider';
import { AuthProvider } from '@/providers/auth-provider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { initFetchInterceptor } from '@/lib/supabase/interceptor';
import { initSupabaseInterceptor } from '@/lib/supabase/supabase-interceptor';
import { useEffect } from 'react';

const inter = Inter({ subsets: ['latin'] });

// Create a client
const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Initialize the interceptors on the client side
  useEffect(() => {
    // The Supabase interceptor must run first to catch any SDK usage
    initSupabaseInterceptor();
    // Then initialize the fetch interceptor for regular API calls
    initFetchInterceptor();
  }, []);

  return (
    <html lang="es">
      <body className={inter.className}>
        <script dangerouslySetInnerHTML={{ __html: \" console.log("  __  __   _   ___  ___   _____   __   ___ ___  _____   ___   _ ___   _      _ _____ \n |  \\/  | /_\\ |   \\| __| | _ ) \\ / /  / __/ _ \\| _ \\ \\ / / | | / __| | |    /_\\_   _|\n | |\\/| |/ _ \\| |) | _|  | _ \\\\ V /  | (_| (_) |   /\\ V /| |_| \\__ \\_| |__ / _ \\| |  \n |_|  |_/_/ \\_\\___/|___| |___/ |_|    \\___\\___/|_|_\\ \\_/  \\___/|___(_)____/_/ \\_\\_|  "); \" }} />
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <CompanyProvider>
              <ThemeProvider>{children}</ThemeProvider>
            </CompanyProvider>
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
} 
