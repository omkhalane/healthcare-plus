
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster"
import { UserRoleProvider } from '@/context/UserRoleContext';

export const metadata: Metadata = {
  title: 'HealthCare+ - Your AI-Powered Healthcare Partner',
  description: 'An intelligent healthcare platform for patients, clinicians, and care teams.',
};

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-body antialiased", inter.variable)}>
        <UserRoleProvider>
          <div className="relative flex min-h-screen flex-col">
            {children}
          </div>
        </UserRoleProvider>
        <Toaster />
      </body>
    </html>
  );
}
