'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Bell, Calendar, Pill, Stethoscope } from "lucide-react";
import Link from "next/link";

const upcomingAppointments = [
  {
    doctor: "Dr. Isabella Rodriguez",
    specialty: "Cardiologist",
    date: "Tomorrow, 10:30 AM",
    type: "Virtual Visit",
  },
  {
    doctor: "Dr. James Chen",
    specialty: "Primary Care Physician",
    date: "June 28, 2024, 2:00 PM",
    type: "In-Person",
  },
];

const medications = [
  { name: "Lisinopril", dosage: "10mg", frequency: "Once a day", status: "Active" },
  { name: "Metformin", dosage: "500mg", frequency: "Twice a day", status: "Active" },
  { name: "Atorvastatin", dosage: "20mg", frequency: "Once at night", status: "Refill Due" },
];

export default function PatientPortalPage() {
  return (
    <div className="grid gap-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, Alexandra!</h1>
        <p className="text-muted-foreground">Here's a summary of your health dashboard.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg animate-slide-in-up" style={{ animationDelay: '100ms' }}>
          <CardHeader>
            <CardTitle>Next Appointment</CardTitle>
            <CardDescription className="text-primary-foreground/80">with Dr. Isabella Rodriguez</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Tomorrow at 10:30 AM</div>
            <p className="text-sm">Virtual Consultation</p>
          </CardContent>
        </Card>
        <Card className="animate-slide-in-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-1" asChild>
              <Link href="/patient/symptom-checker">
                <Stethoscope className="h-6 w-6" />
                <span>Symptom Check</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-1" asChild>
              <Link href="/patient/virtual-visit">
                <Calendar className="h-6 w-6" />
                <span>New Appointment</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="animate-slide-in-up" style={{ animationDelay: '300ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Notifications</span>
              <Bell className="h-5 w-5 text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-start gap-2 text-sm">
                <AlertCircle className="h-4 w-4 mt-0.5 text-destructive" />
                <p>Your prescription for Atorvastatin is due for a refill.</p>
            </div>
             <div className="flex items-start gap-2 text-sm">
                <AlertCircle className="h-4 w-4 mt-0.5 text-primary" />
                <p>New lab results from your recent visit are available.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="animate-slide-in-up" style={{ animationDelay: '400ms' }}>
            <CardHeader>
              <CardTitle>Upcoming Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAppointments.map((appt, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage data-ai-hint="doctor portrait" src={`https://picsum.photos/seed/${appt.doctor}/40/40`} />
                        <AvatarFallback>{appt.doctor.charAt(4)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{appt.doctor}</p>
                        <p className="text-sm text-muted-foreground">{appt.specialty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="font-medium">{appt.date}</p>
                       <p className="text-sm text-muted-foreground">{appt.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="animate-slide-in-up" style={{ animationDelay: '500ms' }}>
            <CardHeader>
              <CardTitle>My Medications</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {medications.map((med) => (
                        <div key={med.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Pill className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-semibold">{med.name}</p>
                                    <p className="text-sm text-muted-foreground">{med.dosage}, {med.frequency}</p>
                                </div>
                            </div>
                            <Badge variant={med.status === 'Refill Due' ? 'destructive' : 'secondary'}>{med.status}</Badge>
                        </div>
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
            <Card className="animate-slide-in-up" style={{ animationDelay: '600ms' }}>
                <CardHeader>
                    <CardTitle>My Care Team</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center gap-4">
                        <Avatar>
                           <AvatarImage data-ai-hint="doctor portrait" src="https://picsum.photos/seed/chen/40/40" />
                           <AvatarFallback>JC</AvatarFallback>
                        </Avatar>
                        <div>
                           <p className="font-semibold">Dr. James Chen</p>
                           <p className="text-sm text-muted-foreground">Primary Care</p>
                        </div>
                     </div>
                      <div className="flex items-center gap-4">
                        <Avatar>
                           <AvatarImage data-ai-hint="doctor portrait" src="https://picsum.photos/seed/rodriguez/40/40" />
                           <AvatarFallback>IR</AvatarFallback>
                        </Avatar>
                        <div>
                           <p className="font-semibold">Dr. Isabella Rodriguez</p>
                           <p className="text-sm text-muted-foreground">Cardiologist</p>
                        </div>
                     </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
