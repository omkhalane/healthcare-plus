
'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Calendar,
  LayoutDashboard,
  LogOut,
  Settings,
  Stethoscope,
  User,
  Video,
  FileText,
  Users,
  Wand2,
  ShieldAlert,
} from 'lucide-react';
import { Icons } from '@/components/icons';
import { Button } from './ui/button';
import React from 'react';
import { useUserRole } from '@/context/UserRoleContext';

export function SidebarNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { userRole, setUserRole, loading } = useUserRole();

  const patientLinks = [
    { href: '/patient', label: 'My Dashboard', icon: LayoutDashboard },
    { href: '/patient/symptom-checker', label: 'Symptom Checker', icon: Stethoscope },
    { href: '/patient/virtual-visit', label: 'Virtual Visit', icon: Video },
    { href: '/patient/medical-records', label: 'Medical Records', icon: FileText },
  ];

  const adminLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/notes', label: 'AI Notes', icon: Wand2 },
    { href: '/dashboard/decision-support', label: 'Decision Support', icon: ShieldAlert },
    { href: '/dashboard/schedule', label: 'Scheduling', icon: Calendar },
    { href: '/dashboard/virtual-visit', label: 'Virtual Visit', icon: Video },
    { href: '/dashboard/user-management', label: 'User Management', icon: Users },
  ];

  const isActive = (href: string) => pathname === href;

  const handleLogout = () => {
    setUserRole(null);
    router.push('/login');
  };

  const renderLinks = (links: any[]) => {
    return links.map((link) => (
      <SidebarMenuItem key={link.href}>
        <Link href={link.href} passHref>
          <SidebarMenuButton isActive={isActive(link.href)} asChild>
            <span>
              <link.icon />
              <span>{link.label}</span>
            </span>
          </SidebarMenuButton>
        </Link>
      </SidebarMenuItem>
    ));
  };
  
  const isDashboardOrPatientPage = pathname.startsWith('/dashboard') || pathname.startsWith('/patient');

  if (loading || !isDashboardOrPatientPage) {
    if (isDashboardOrPatientPage) {
        // Render a skeleton or nothing to prevent layout shift while loading
        return (
             <>
              <SidebarHeader>
                <div className="flex items-center gap-2">
                  <Icons.logo className="h-8 w-8 text-primary" />
                  <span className="text-xl font-semibold text-primary">HealthCare+</span>
                </div>
              </SidebarHeader>
              <SidebarContent />
              <SidebarFooter>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <LogOut />
                  <span>Logout</span>
                </Button>
              </SidebarFooter>
            </>
        )
    }
    return null;
  }


  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-semibold text-primary">HealthCare+</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {userRole === 'patient' && (
          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center">
              <User className="mr-2" />
              Patient
            </SidebarGroupLabel>
            <SidebarMenu>{renderLinks(patientLinks)}</SidebarMenu>
          </SidebarGroup>
        )}

        {userRole === 'admin' && (
          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center">
              <Settings className="mr-2" />
              Admin
            </SidebarGroupLabel>
            <SidebarMenu>{renderLinks(adminLinks)}</SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarFooter>
        <Button variant="ghost" className="w-full justify-start gap-2" onClick={handleLogout}>
          <LogOut />
          <span>Logout</span>
        </Button>
      </SidebarFooter>
    </>
  );
}
