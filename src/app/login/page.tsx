
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Icons } from '@/components/icons';
import { useUserRole } from '@/context/UserRoleContext';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { setUserRole } = useUserRole();
  const [currentTab, setCurrentTab] = useState('patient');

  const handleLogin = () => {
    setUserRole(currentTab);
    toast({
      title: 'Login Successful',
      description: `You are now logged in as a ${currentTab}.`,
    });
    
    if (currentTab === 'patient') {
      router.push('/patient');
    } else {
      router.push('/dashboard');
    }
  };
  
  const handleTabChange = (value: string) => {
    setCurrentTab(value);
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-200 animate-gradient-xy"></div>
        <div className="relative z-10 w-full max-w-md px-4">
            <Tabs defaultValue="patient" className="w-full animate-fade-in-up" onValueChange={handleTabChange}>
                <div className="flex justify-center mb-6">
                    <div className="flex items-center gap-3">
                        <Icons.logo className="h-10 w-10 text-primary" />
                        <h1 className="text-3xl font-bold text-primary tracking-tight">HealthCare+</h1>
                    </div>
                </div>
                <TabsList className="grid w-full grid-cols-2 bg-white/50 backdrop-blur-sm">
                <TabsTrigger value="patient">Patient</TabsTrigger>
                <TabsTrigger value="admin">Admin / Doctor</TabsTrigger>
                </TabsList>
                <TabsContent value="patient">
                <Card className="bg-white/30 backdrop-blur-lg border border-white/30 shadow-2xl animate-slide-in-up" style={{ animationDelay: '200ms' }}>
                    <CardHeader>
                    <CardTitle className="text-2xl font-bold text-center">Patient Login</CardTitle>
                    <CardDescription className="text-center">
                        Access your health records and manage your appointments.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                    <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: '300ms' }}>
                        <Label htmlFor="email-patient">Email</Label>
                        <Input id="email-patient" type="email" defaultValue="patient@example.com" placeholder="patient@example.com" className="bg-white/50 focus:bg-white/80"/>
                    </div>
                    <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: '400ms' }}>
                        <Label htmlFor="password-patient">Password</Label>
                        <Input id="password-patient" type="password" defaultValue="password" placeholder="••••••••" className="bg-white/50 focus:bg-white/80"/>
                    </div>
                    </CardContent>
                    <CardFooter className="animate-slide-in-up" style={{ animationDelay: '500ms' }}>
                    <Button className="w-full bg-gradient-to-r from-primary to-accent text-white transform hover:scale-105 transition-transform duration-300" onClick={handleLogin}>Login</Button>
                    </CardFooter>
                </Card>
                </TabsContent>
                <TabsContent value="admin">
                <Card className="bg-white/30 backdrop-blur-lg border border-white/30 shadow-2xl animate-slide-in-up" style={{ animationDelay: '200ms' }}>
                    <CardHeader>
                    <CardTitle className="text-2xl font-bold text-center">Admin & Doctor Login</CardTitle>
                    <CardDescription className="text-center">
                        Access the clinician dashboard and manage the system.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                    <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: '300ms' }}>
                        <Label htmlFor="email-admin">Email</Label>
                        <Input id="email-admin" type="email" defaultValue="admin@example.com" placeholder="admin@example.com" className="bg-white/50 focus:bg-white/80"/>
                    </div>
                    <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: '400ms' }}>
                        <Label htmlFor="password-admin">Password</Label>
                        <Input id="password-admin" type="password" defaultValue="password" placeholder="••••••••" className="bg-white/50 focus:bg-white/80" />
                    </div>
                    </CardContent>
                    <CardFooter className="animate-slide-in-up" style={{ animationDelay: '500ms' }}>
                    <Button className="w-full bg-gradient-to-r from-primary to-accent text-white transform hover:scale-105 transition-transform duration-300" onClick={handleLogin}>Login</Button>
                    </CardFooter>
                </Card>
                </TabsContent>
            </Tabs>
        </div>
    </div>
  );
}
