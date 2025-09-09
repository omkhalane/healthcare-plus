'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { checkSymptoms, SymptomCheckerOutput } from '@/ai/flows/ai-symptom-checker';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Stethoscope, AlertTriangle, ListChecks, HeartPulse, ShieldAlert, Upload, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  symptoms: z.string().min(10, 'Please describe your symptoms in at least 10 characters.'),
  vitals: z.string().optional(),
  images: z.custom<FileList>().optional(),
});

const UrgencyInfo = {
    emergency: {
        title: "Emergency",
        description: "Please seek immediate medical attention. Go to the nearest emergency room or call 911.",
        icon: <AlertTriangle className="h-8 w-8 text-destructive" />,
        badgeVariant: "destructive" as "destructive",
    },
    'see PCP': {
        title: "See Primary Care Provider",
        description: "It is recommended to schedule an appointment with your primary care provider soon.",
        icon: <Stethoscope className="h-8 w-8 text-primary" />,
        badgeVariant: "default" as "default",
    },
    televisit: {
        title: "Tele-visit Recommended",
        description: "A virtual consultation with a healthcare provider may be appropriate for your symptoms.",
        icon: <HeartPulse className="h-8 w-8 text-primary" />,
        badgeVariant: "secondary" as "secondary",
    },
    'self-care': {
        title: "Self-Care",
        description: "Your symptoms may be manageable at home. Monitor your condition and consult a doctor if it worsens.",
        icon: <ShieldAlert className="h-8 w-8 text-accent-foreground" />,
        badgeVariant: "outline" as "outline",
    }
}

export default function SymptomCheckerPage() {
  const [result, setResult] = useState<SymptomCheckerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: '',
      vitals: '',
    },
  });

  const fileRef = form.register("images");

  const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      let imagePromises: Promise<string>[] = [];
      if (values.images) {
        for (let i = 0; i < values.images.length; i++) {
            imagePromises.push(toBase64(values.images[i]));
        }
      }
      const imageStrings = await Promise.all(imagePromises);

      const output = await checkSymptoms({ 
        symptoms: values.symptoms,
        vitals: values.vitals,
        images: imageStrings,
      });
      setResult(output);
    } catch (error) {
      console.error('AI error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'The AI symptom checker is currently unavailable. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Symptom Checker</CardTitle>
          <CardDescription>Describe your symptoms to get an initial assessment and guidance on next steps. This tool does not provide medical advice.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>How are you feeling today?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I have a sharp pain in my chest, and I'm feeling short of breath..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vitals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vitals (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Temperature: 100.4°F, BP: 120/80 mmHg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="images"
                render={({ field }) => (
                   <FormItem>
                    <FormLabel>Upload Images (Optional)</FormLabel>
                    <FormDescription>You can upload images of affected areas (e.g., rashes, swelling).</FormDescription>
                    <FormControl>
                        <div className="relative">
                            <Upload className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input type="file" multiple className="pl-10" {...fileRef} />
                        </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Stethoscope className="mr-2 h-4 w-4" />}
                Check Symptoms
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Assessment Results</h2>
        {isLoading && (
            <Card>
              <CardContent className="p-6 flex flex-col items-center justify-center min-h-[300px]">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Analyzing your symptoms...</p>
              </CardContent>
            </Card>
        )}
        {result && (
            <div className="space-y-4">
                 <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>Disclaimer</AlertTitle>
                  <AlertDescription>
                    This is an AI-generated assessment and not a medical diagnosis. Please consult with a qualified healthcare professional for any health concerns.
                  </AlertDescription>
                </Alert>
                <Card>
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                        {UrgencyInfo[result.urgencyScore].icon}
                        <div>
                            <CardTitle>
                                <Badge variant={UrgencyInfo[result.urgencyScore].badgeVariant} className="text-sm">
                                    {UrgencyInfo[result.urgencyScore].title}
                                </Badge>
                            </CardTitle>
                            <CardDescription className="pt-2">{UrgencyInfo[result.urgencyScore].description}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
                {result.redFlagAlerts && (
                    <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>Red Flag Alerts</AlertTitle>
                        <AlertDescription>{result.redFlagAlerts}</AlertDescription>
                    </Alert>
                )}
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center"><ListChecks className="mr-2"/>Suggested Next Steps</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{result.suggestedNextSteps}</p>
                    </CardContent>
                    <CardFooter>
                        <p className="text-xs text-muted-foreground">AI Confidence: {Math.round(result.confidence * 100)}%</p>
                    </CardFooter>
                </Card>
            </div>
        )}
        {!isLoading && !result && (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground min-h-[300px] flex items-center justify-center">
              <p>Your assessment results will appear here.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
