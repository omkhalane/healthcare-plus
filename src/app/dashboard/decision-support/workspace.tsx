'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { clinicalDecisionSupportAlerts, ClinicalDecisionSupportOutput } from '@/ai/flows/clinical-decision-support-alerts';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, ShieldAlert, FlaskConical, Stethoscope, AlertTriangle, Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  medications: z.string().trim().min(1, 'Please enter at least one medication.').max(2000),
  conditions: z.string().trim().min(1, 'Please enter at least one condition.').max(2000),
  labResults: z.string().max(2000).optional(),
  patientAge: z.number().int().min(0).max(120),
  patientGender: z.enum(['male', 'female', 'other']),
});

export default function ClinicalDecisionSupportPage({ enabled }: { enabled: boolean }) {
  const [result, setResult] = useState<ClinicalDecisionSupportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medications: 'Lisinopril 10mg, Metformin 500mg',
      conditions: 'Hypertension, Type 2 Diabetes',
      labResults: 'eGFR 55, A1C 7.2%',
      patientAge: 65,
      patientGender: 'male',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!enabled || isLoading) return;
    setIsLoading(true);
    setResult(null);
    try {
      const input = {
        ...values,
        medications: values.medications.split(',').map(s => s.trim()).filter(Boolean),
        conditions: values.conditions.split(',').map(s => s.trim()).filter(Boolean),
        labResults: values.labResults?.split(',').map(s => s.trim()).filter(Boolean) || [],
      }
      const output = await clinicalDecisionSupportAlerts(input);
      setResult(output);
    } catch (error) {
      // Do not log clinical text or provider errors in the browser.
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get clinical decision support alerts. Please check whether demo AI is configured and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>Clinical Decision Support</CardTitle>
          <CardDescription>Enter patient data to check for potential issues and get guideline-based suggestions.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            {!enabled && <p role="status" className="mx-6 mb-4 rounded-lg border bg-muted p-3 text-sm">AI is disabled. Configure the server environment to enable fictional examples.</p>}
            <div className="mx-6 mb-4 space-y-3 rounded-lg border bg-secondary p-3 text-sm"><p>Experimental AI, disabled unless configured. Use fictional data only. Text is sent to the configured AI provider; outputs require independent clinician review.</p><label className="flex items-start gap-2"><input type="checkbox" required className="mt-1" /> I will submit fictional information only.</label></div>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="medications"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Medications (comma-separated)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Aspirin 81mg, Atorvastatin 20mg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="conditions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Medical Conditions (comma-separated)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Hyperlipidemia, Coronary Artery Disease" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="labResults"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relevant Lab Results (comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., LDL 110, BP 140/90" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="patientAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Patient Age</FormLabel>
                      <FormControl>
                        <Input type="number" min={0} max={120} placeholder="e.g., 58" {...field} value={field.value ?? ''} onChange={e => field.onChange(e.target.value === '' ? undefined : e.target.valueAsNumber)} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="patientGender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Patient Gender</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={!enabled || isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldAlert className="mr-2 h-4 w-4" />}
                Analyze Patient Data
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold">AI-Generated Alerts</h2>
        {isLoading && (
            <Card>
              <CardContent className="p-6 flex flex-col items-center justify-center min-h-[300px]">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Analyzing clinical data...</p>
              </CardContent>
            </Card>
        )}
        {result && (
          <div className="space-y-4">
             {result.drugInteractions.length > 0 && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Potential Drug Interactions</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    {result.drugInteractions.map((item, index) => <li key={index}>{item}</li>)}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            {result.guidelineDiscrepancies.length > 0 && (
              <Alert>
                <Stethoscope className="h-4 w-4" />
                <AlertTitle>Guideline Discrepancies</AlertTitle>
                <AlertDescription>
                   <ul className="list-disc pl-5 mt-2 space-y-1">
                    {result.guidelineDiscrepancies.map((item, index) => <li key={index}>{item}</li>)}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            {result.suggestedActions.length > 0 && (
                <Alert className="border-accent">
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle>Suggested Actions</AlertTitle>
                    <AlertDescription>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            {result.suggestedActions.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </AlertDescription>
                </Alert>
            )}

             {(result.drugInteractions.length === 0 && result.guidelineDiscrepancies.length === 0) && (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p>No critical alerts identified based on the provided data.</p>
                  </CardContent>
                </Card>
             )}
          </div>
        )}
        {!isLoading && !result && (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground min-h-[300px] flex items-center justify-center">
              <p>AI-generated alerts and suggestions will appear here.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
