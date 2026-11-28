'use client';
import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, ArrowUpRight, Calendar, Check, MessageSquare, Plus, Trash2, UserPlus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const initialPatients = [
  { name: 'Liam Johnson', email: 'liam@example.com', status: 'New', lastVisit: '2023-06-23' },
  { name: 'Olivia Smith', email: 'olivia@example.com', status: 'Follow-up', lastVisit: '2023-06-20' },
  { name: 'Noah Williams', email: 'noah@example.com', status: 'Stable', lastVisit: '2023-06-18' },
  { name: 'Emma Brown', email: 'emma@example.com', status: 'At Risk', lastVisit: '2023-06-22' },
];

const initialTasks = [
  { id: 1, description: 'Review lab results for Olivia Smith', due: 'Today', completed: false },
  { id: 2, description: 'Follow up with Emma Brown about medication', due: 'Tomorrow', completed: false },
  { id: 3, description: 'Prepare notes for new patient Liam Johnson', due: 'Today', completed: true },
];

export default function DashboardPage() {
  const [patients] = useState(initialPatients);
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState('');

  const handleAddTask = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim() || newTask.trim().length > 160) return;
    const newTaskItem = {
      id: Date.now(),
      description: newTask.trim(),
      due: 'Today',
      completed: false,
    };
    setTasks(prevTasks => [newTaskItem, ...prevTasks]);
    setNewTask('');
  }, [newTask]);

  const toggleTask = useCallback((id: number) => {
    setTasks(prevTasks => prevTasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task)));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks(prevTasks => prevTasks.filter(task => !task.completed));
  }, []);

  const hasCompletedTasks = useMemo(() => tasks.some(t => t.completed), [tasks]);

  return (
    <div className="grid gap-6"><div><h1 className="text-3xl font-semibold tracking-tight">Clinical overview</h1><p className="mt-2 text-muted-foreground">Sample activity and temporary tasks.</p></div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="animate-slide-in-up bg-gradient-to-br from-secondary to-background hover:shadow-2xl transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground/80">Appointments Today</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+5 from yesterday</p>
          </CardContent>
        </Card>
        <Card className="animate-slide-in-up" style={{ animationDelay: '100ms' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Patients</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">+3</div>
            <p className="text-xs text-muted-foreground">+1 since last week</p>
          </CardContent>
        </Card>
        <Card className="animate-slide-in-up" style={{ animationDelay: '200ms' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Notes</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">2 are overdue</p>
          </CardContent>
        </Card>
        <Card className="animate-slide-in-up" style={{ animationDelay: '300ms' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">3 unread</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 animate-slide-in-up bg-white/60 backdrop-blur-sm" style={{ animationDelay: '400ms' }}>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Patients</CardTitle>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/user-management">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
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
                {patients.map(patient => (
                  <TableRow key={patient.name} className="hover:bg-primary/5">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>

                           <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{patient.name}</div>
                          <div className="hidden text-sm text-muted-foreground md:inline">{patient.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{patient.lastVisit}</TableCell>
                    <TableCell>
                       <Badge variant={patient.status === 'At Risk' ? 'destructive' : patient.status === 'New' ? 'default' : 'secondary'} className={cn(patient.status === 'At Risk' && 'bg-gradient-to-r from-red-500 to-orange-500 text-white')}>
                        {patient.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="animate-slide-in-up" style={{ animationDelay: '500ms' }}>
          <CardHeader>
            <CardTitle>My Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleAddTask} className="flex items-center gap-2">
              <Input
                placeholder="Add a new task..." maxLength={160} aria-label="New demo task"
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                className="focus-visible:ring-primary focus-visible:animate-glow"
              />
              <Button type="submit" size="icon" aria-label="Add task" className="bg-gradient-to-r from-primary to-accent text-white transform hover:scale-105 transition-transform">
                <Plus className="h-4 w-4" />
              </Button>
            </form>
            <Separator />
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {tasks.length > 0 ? (
                tasks.map(task => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => toggleTask(task.id)}
                  >
                    <div
                      className={cn(
                        'h-5 w-5 rounded-sm border-2 flex items-center justify-center shrink-0 transition-all duration-300',
                        task.completed ? 'bg-primary border-primary text-primary-foreground animate-in zoom-in-50' : 'border-muted-foreground'
                      )}
                    >
                      {task.completed && <Check className="h-4 w-4" />}
                    </div>
                    <div className="flex-1">
                      <p className={cn('text-sm font-medium transition-all', task.completed && 'line-through text-muted-foreground')}>
                        {task.description}
                      </p>
                      <p className="text-xs text-muted-foreground">Due: {task.due}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No pending tasks.</p>
              )}
            </div>
          </CardContent>
          {hasCompletedTasks && (
            <>
              <Separator />
              <div className="p-4 pt-2">
                <Button variant="outline" size="sm" className="w-full" onClick={clearCompleted}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear Completed Tasks
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
