'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import { format, isSameDay } from 'date-fns';

interface Appointment {
  id: number;
  time: string;
  patient: string;
  type: string;
  doctor: string;
  date: Date;
}

const getInitialAppointments = (): Appointment[] => {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(today.getDate() + 2);

  return [
    { id: 1, time: '09:00', patient: 'Liam Johnson', type: 'New Patient Visit', doctor: 'Dr. Chen', date: today },
    { id: 2, time: '10:30', patient: 'Olivia Smith', type: 'Follow-up', doctor: 'Dr. Chen', date: today },
    { id: 3, time: '11:00', patient: 'Noah Williams', type: 'Virtual Visit', doctor: 'Dr. Rodriguez', date: today },
    { id: 4, time: '13:30', patient: 'Emma Brown', type: 'Annual Physical', doctor: 'Dr. Chen', date: tomorrow },
    { id: 5, time: '14:15', patient: 'Ava Jones', type: 'Consultation', doctor: 'Dr. Rodriguez', date: tomorrow },
    { id: 6, time: '09:30', patient: 'James Wilson', type: 'Follow-up', doctor: 'Dr. Chen', date: dayAfter },
  ];
};

// Mock data that would typically come from your user database
const availablePatients = ['Liam Johnson', 'Olivia Smith', 'Noah Williams', 'Emma Brown', 'Ava Jones', 'James Wilson'];
const availableDoctors = ['Dr. Chen', 'Dr. Rodriguez'];
const appointmentTypes = ['New Patient Visit', 'Follow-up', 'Virtual Visit', 'Annual Physical', 'Consultation'];

export default function SchedulePage() {
  const [appointments, setAppointments] = useState<Appointment[]>(getInitialAppointments);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(() => new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [error, setError] = useState('');

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hoursNum = parseInt(hours, 10);
    const ampm = hoursNum >= 12 ? 'PM' : 'AM';
    const formattedHours = hoursNum % 12 || 12;
    return `${formattedHours}:${minutes} ${ampm}`;
  }

  const handleAddAppointment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedDate) return;
    setError('');

    const formData = new FormData(event.currentTarget);
    const newAppointment: Appointment = {
      id: Date.now(),
      patient: formData.get('patient') as string,
      time: formData.get('time') as string,
      type: formData.get('type') as string,
      doctor: formData.get('doctor') as string,
      date: selectedDate,
    };
    const validTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(newAppointment.time);
    if (!validTime || !availablePatients.includes(newAppointment.patient) || !availableDoctors.includes(newAppointment.doctor) || !appointmentTypes.includes(newAppointment.type)) { setError('Choose a valid patient, doctor, type and time.'); return; }
    const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
    if (minutes(newAppointment.time) + 60 > 1440) { setError('The 60-minute appointment must finish on the same day.'); return; }
    if (appointments.some(a => isSameDay(a.date, newAppointment.date) && (a.doctor === newAppointment.doctor || a.patient === newAppointment.patient) && Math.abs(minutes(a.time) - minutes(newAppointment.time)) < 60)) { setError('This time overlaps another appointment for the patient or doctor.'); return; }
    // Sort appointments by time
    const updatedAppointments = [...appointments, newAppointment].sort((a, b) => {
        if (a.date.getTime() !== b.date.getTime()) {
            return a.date.getTime() - b.date.getTime();
        }
        return a.time.localeCompare(b.time);
    });
    setAppointments(updatedAppointments);
    setIsDialogOpen(false);
  };
  
  const handleDeleteAppointment = (id: number) => {
      setAppointments(appointments.filter(appt => appt.id !== id));
  }
  
  const appointmentsForSelectedDay = useMemo(
    () => appointments
      .filter(appt => selectedDate && isSameDay(appt.date, selectedDate))
      .sort((a, b) => a.time.localeCompare(b.time)),
    [appointments, selectedDate]
  );

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3">
            <CardTitle>
                Schedule for {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : 'a selected date'}
            </CardTitle>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button disabled={!selectedDate}>
                  <Plus className="mr-2 h-4 w-4" />
                  Schedule Appointment
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>New Appointment</DialogTitle>
                  <DialogDescription>
                    Scheduling for {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : ''}. Fill in the details below.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddAppointment}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="patient" className="text-right">Patient</Label>
                            <Select name="patient" required>
                                <SelectTrigger className="col-span-3"><SelectValue placeholder="Select a patient" /></SelectTrigger>
                                <SelectContent>
                                    {availablePatients.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="time" className="text-right">Time</Label>
                            <Input id="time" name="time" type="time" className="col-span-3" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="type" className="text-right">Type</Label>
                            <Select name="type" required>
                                <SelectTrigger className="col-span-3"><SelectValue placeholder="Select a type" /></SelectTrigger>
                                <SelectContent>
                                    {appointmentTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="doctor" className="text-right">Doctor</Label>
                            <Select name="doctor" required>
                                <SelectTrigger className="col-span-3"><SelectValue placeholder="Select a doctor" /></SelectTrigger>
                                <SelectContent>
                                    {availableDoctors.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                        <Button type="submit">Add Appointment</Button>
                    </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {appointmentsForSelectedDay.length > 0 ? appointmentsForSelectedDay.map((appt) => (
                <div key={appt.id} className="flex items-start gap-4 group">
                  <div className="w-20 text-right">
                    <p className="font-semibold">{formatTime(appt.time)}</p>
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
                        <div className="flex items-center gap-2">
                           <Avatar className="h-8 w-8">

                            <AvatarFallback>{appt.patient.charAt(0)}</AvatarFallback>
                           </Avatar>
                           <Button 
                             variant="ghost" 
                             size="icon" 
                             className="h-8 w-8 text-muted-foreground hover:text-destructive"
                             aria-label={'Delete appointment for ' + appt.patient} onClick={() => { if (window.confirm('Remove this demo appointment?')) handleDeleteAppointment(appt.id); }}
                            >
                                <Trash2 className="h-4 w-4" />
                           </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )) : (
                <p className="text-center text-muted-foreground py-8">No appointments scheduled for this day.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardContent className="p-0">
            <Calendar 
              mode="single" 
              selected={selectedDate} 
              onSelect={setSelectedDate} 
              className="rounded-md" 
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
