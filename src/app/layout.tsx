
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster"
import { UserRoleProvider } from '@/context/UserRoleContext';

export const metadata: Metadata = {
  title: 'HealthCare+ - Your AI-Powered Healthcare Partner',
  description: 'An intelligent healthcare platform for patients, clinicians, and care teams.',
};

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-body antialiased", poppins.variable)}>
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
