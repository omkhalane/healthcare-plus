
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
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Tabs defaultValue="patient" className="w-[400px] animate-fade-in" onValueChange={handleTabChange}>
        <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2">
                <Icons.logo className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-primary">CareNexus</h1>
            </div>
        </div>
        <TabsList className="grid w-full grid-cols-2 bg-muted/50">
          <TabsTrigger value="patient">Patient</TabsTrigger>
          <TabsTrigger value="admin">Admin / Doctor</TabsTrigger>
        </TabsList>
        <TabsContent value="patient">
          <Card className="bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Patient Login</CardTitle>
              <CardDescription>
                Access your health records and manage your appointments.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="email-patient">Email</Label>
                <Input id="email-patient" type="email" defaultValue="patient@example.com" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="password-patient">Password</Label>
                <Input id="password-patient" type="password" defaultValue="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-primary to-accent text-white" onClick={handleLogin}>Login</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="admin">
          <Card className="bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Admin & Doctor Login</CardTitle>
              <CardDescription>
                Access the clinician dashboard and manage the system.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="email-admin">Email</Label>
                <Input id="email-admin" type="email" defaultValue="admin@example.com" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="password-admin">Password</Label>
                <Input id="password-admin" type="password" defaultValue="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-primary to-accent text-white" onClick={handleLogin}>Login</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
