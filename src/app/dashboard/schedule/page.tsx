import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

const appointments = [
  { time: "9:00 AM", patient: "Liam Johnson", type: "New Patient Visit", doctor: "Dr. Chen" },
  { time: "10:30 AM", patient: "Olivia Smith", type: "Follow-up", doctor: "Dr. Chen" },
  { time: "11:00 AM", patient: "Noah Williams", type: "Virtual Visit", doctor: "Dr. Rodriguez" },
  { time: "1:30 PM", patient: "Emma Brown", type: "Annual Physical", doctor: "Dr. Chen" },
  { time: "2:15 PM", patient: "Ava Jones", type: "Consultation", doctor: "Dr. Rodriguez" },
];

export default function SchedulePage() {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule - June 24, 2024</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {appointments.map((appt) => (
                <div key={appt.time} className="flex items-start gap-4">
                  <div className="w-20 text-right">
                    <p className="font-semibold">{appt.time}</p>
                    <p className="text-sm text-muted-foreground">60 min</p>
                  </div>
                  <div className="relative w-full">
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-full -translate-x-4"></span>
                    <div className="pl-4">
                      <p className="font-semibold">{appt.patient}</p>
                      <div className="flex items-center justify-between">
                         <div>
                            <p className="text-sm text-muted-foreground">{appt.type}</p>
                            <p className="text-xs text-muted-foreground">{appt.doctor}</p>
                         </div>
                         <Avatar className="h-8 w-8">
                             <AvatarImage data-ai-hint="person portrait" src={`https://picsum.photos/seed/${appt.patient}/32/32`} />
                             <AvatarFallback>{appt.patient.charAt(0)}</AvatarFallback>
                         </Avatar>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
           <CardContent className="p-0">
            <Calendar
              mode="single"
              selected={new Date()}
              className="rounded-md"
            />
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
