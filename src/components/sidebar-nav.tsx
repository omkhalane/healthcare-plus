'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  BriefcaseMedical,
  Calendar,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
  Stethoscope,
  User,
  Video,
  FileText,
  AlertTriangle,
  Users,
} from 'lucide-react';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import React from 'react';

export function SidebarNav() {
  const pathname = usePathname();

  const patientLinks = [
    { href: '/dashboard/patient', label: 'My Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/symptom-checker', label: 'Symptom Checker', icon: Stethoscope },
    { href: '/dashboard/virtual-visit', label: 'Virtual Visit', icon: Video },
  ];

  const clinicianLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/notes', label: 'AI-Assisted Notes', icon: FileText },
    { href: '/dashboard/decision-support', label: 'Decision Support', icon: AlertTriangle },
  ];

  const adminLinks = [
    { href: '/dashboard/schedule', label: 'Scheduling', icon: Calendar },
    { href: '/dashboard/users', label: 'User Management', icon: Users },
  ];


  const isActive = (href: string) => pathname === href;

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
           <Icons.logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-semibold text-primary">CareNexus</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center"><User className="mr-2"/>Patient</SidebarGroupLabel>
          <SidebarMenu>
            {patientLinks.map((link) => (
              <SidebarMenuItem key={link.href}>
                <Link href={link.href} passHref>
                  <SidebarMenuButton isActive={isActive(link.href)} asChild>
                    <span>
                      <link.icon/>
                      <span>{link.label}</span>
                    </span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center"><BriefcaseMedical className="mr-2"/>Clinician</SidebarGroupLabel>
          <SidebarMenu>
            {clinicianLinks.map((link) => (
              <SidebarMenuItem key={link.href}>
                <Link href={link.href} passHref>
                  <SidebarMenuButton isActive={isActive(link.href)} asChild>
                    <span>
                      <link.icon/>
                      <span>{link.label}</span>
                    </span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center"><Settings className="mr-2"/>Admin</SidebarGroupLabel>
          <SidebarMenu>
            {adminLinks.map((link) => (
               <SidebarMenuItem key={link.href}>
                <Link href={link.href} passHref>
                  <SidebarMenuButton isActive={isActive(link.href)} asChild>
                    <span>
                      <link.icon/>
                      <span>{link.label}</span>
                    </span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

      </SidebarContent>
      <SidebarFooter>
         <Button variant="ghost" className="w-full justify-start gap-2">
            <LogOut />
            <span>Logout</span>
         </Button>
      </SidebarFooter>
    </>
  );
}
