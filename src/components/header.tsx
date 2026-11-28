'use client';

import { usePathname } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { logout } from '@/app/login/actions';
import type { Role } from '@/lib/session-token';

const titles: Record<string, string> = {
  '/dashboard': 'Overview', '/dashboard/virtual-visit': 'Device preview', '/patient': 'Patient overview',
  '/patient/symptom-checker': 'Symptom education', '/patient/virtual-visit': 'Device preview',
  '/dashboard/notes': 'AI note drafting', '/dashboard/decision-support': 'Decision support',
  '/dashboard/schedule': 'Scheduling', '/dashboard/user-management': 'Demo users', '/patient/medical-records': 'Medical records',
};

export function Header({ role }: { role: Role }) {
  const title = titles[usePathname()] || 'HealthCare+';
  return <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-3 border-b bg-card px-4 md:px-6">
    <div className="flex min-w-0 items-center gap-3"><SidebarTrigger /><div className="min-w-0"><p className="hidden text-xs text-muted-foreground sm:block">{role === 'patient' ? 'Patient workspace' : 'Clinical workspace'}</p><p className="truncate font-semibold">{title}</p></div></div>
    <form action={logout}><Button type="submit" variant="outline" size="sm" className="gap-2"><LogOut className="h-4 w-4" /> Sign out</Button></form>
  </header>;
}
