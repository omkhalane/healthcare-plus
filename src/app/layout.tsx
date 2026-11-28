import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: { default: 'HealthCare+ | Healthcare workflow demo', template: '%s | HealthCare+' },
  description: 'An educational healthcare interface prototype with separate patient and clinical-team workspaces.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="min-h-screen bg-background font-body antialiased">{children}<Toaster /></body></html>;
}
