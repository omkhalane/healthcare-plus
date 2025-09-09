import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ArrowUpRight, Calendar, UserPlus } from "lucide-react";

const patients = [
  { name: "Liam Johnson", email: "liam@example.com", status: "New", lastVisit: "2023-06-23" },
  { name: "Olivia Smith", email: "olivia@example.com", status: "Follow-up", lastVisit: "2023-06-20" },
  { name: "Noah Williams", email: "noah@example.com", status: "Stable", lastVisit: "2023-06-18" },
  { name: "Emma Brown", email: "emma@example.com", status: "At Risk", lastVisit: "2023-06-22" },
];

const tasks = [
    { description: "Review lab results for Olivia Smith", due: "Today" },
    { description: "Follow up with Emma Brown about medication", due: "Tomorrow" },
    { description: "Prepare notes for new patient Liam Johnson", due: "Today" },
]

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+5 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Patients</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+3</div>
            <p className="text-xs text-muted-foreground">+1 since last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Notes</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">2 are overdue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">3 unread</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center">
             <div className="grid gap-2">
                <CardTitle>Recent Patients</CardTitle>
             </div>
             <Button asChild size="sm" className="ml-auto gap-1">
                <a href="#">
                   View All
                   <ArrowUpRight className="h-4 w-4" />
                </a>
             </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead className="hidden md:table-cell">Last Visit</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patients.map((patient) => (
                  <TableRow key={patient.name}>
                    <TableCell>
                      <div className="font-medium">{patient.name}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">{patient.email}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{patient.lastVisit}</TableCell>
                    <TableCell>
                      <Badge variant={patient.status === 'At Risk' ? 'destructive' : 'outline'}>{patient.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
           <CardHeader>
             <CardTitle>My Tasks</CardTitle>
           </CardHeader>
           <CardContent className="grid gap-4">
              {tasks.map((task, index) => (
                  <div key={index} className="flex items-start gap-4">
                     <div className="flex-1">
                        <p className="text-sm font-medium">{task.description}</p>
                        <p className="text-sm text-muted-foreground">Due: {task.due}</p>
                     </div>
                     <Button variant="outline" size="sm">View</Button>
                  </div>
              ))}
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
