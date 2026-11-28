'use client';

import Link from 'next/link';
import { GitHubLink } from '@/components/github-link';
import { usePathname } from 'next/navigation';
import { Activity, CalendarDays, ClipboardList, FileText, LayoutDashboard, ShieldAlert, Stethoscope, Users, Video } from 'lucide-react';
import { SidebarContent, SidebarHeader, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, useSidebar } from '@/components/ui/sidebar';
import type { Role } from '@/lib/session-token';

const patientLinks = [
  { href: '/patient', label: 'Overview', icon: LayoutDashboard },
  { href: '/patient/symptom-checker', label: 'Symptom education', icon: Stethoscope },
  { href: '/patient/virtual-visit', label: 'Device preview', icon: Video },
  { href: '/patient/medical-records', label: 'Medical records', icon: FileText },
];
const adminLinks = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/notes', label: 'AI note drafting', icon: ClipboardList },
  { href: '/dashboard/decision-support', label: 'Decision support', icon: ShieldAlert },
  { href: '/dashboard/schedule', label: 'Scheduling', icon: CalendarDays },
  { href: '/dashboard/virtual-visit', label: 'Device preview', icon: Video },
  { href: '/dashboard/user-management', label: 'Demo users', icon: Users },
];

export function SidebarNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  return <>
    <SidebarHeader className="p-4"><Link href="/" className="flex items-center gap-2 font-semibold text-lg"><span className="rounded-lg bg-primary p-2 text-primary-foreground"><Activity className="h-5 w-5" /></span> HealthCare+</Link></SidebarHeader>
    <SidebarContent><SidebarGroup><SidebarGroupLabel>{role === 'patient' ? 'Patient workspace' : 'Clinical workspace'}</SidebarGroupLabel><SidebarMenu>
      {(role === 'patient' ? patientLinks : adminLinks).map(({href,label,icon:Icon}) => <SidebarMenuItem key={href}><SidebarMenuButton asChild isActive={pathname === href}><Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => { if (isMobile) setOpenMobile(false); }}><Icon /><span>{label}</span></Link></SidebarMenuButton></SidebarMenuItem>)}
    </SidebarMenu></SidebarGroup></SidebarContent>
    <SidebarFooter className="p-4 text-xs leading-relaxed text-muted-foreground">Educational demo<br/><GitHubLink className="hover:text-primary" label="Source on GitHub" /></SidebarFooter>
  </>;
}
