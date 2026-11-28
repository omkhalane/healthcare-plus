'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateClinicalNote, GenerateClinicalNoteOutput } from '@/ai/flows/generate-clinical-notes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Wand2, FileText, Pill, AlertTriangle, ListChecks } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  transcript: z.string().trim().min(50, 'Please provide a more detailed transcript.').max(12000),
});

const defaultTranscript = `Patient: "Hi Dr. Smith. I've been having this really bad headache for the last two days. It's mostly on the right side of my head."
Doctor: "I see. On a scale of 1 to 10, how would you rate the pain?"
Patient: "It's a solid 8. And I've been feeling nauseous and sensitive to light."
Doctor: "Any other symptoms? Fever, neck stiffness?"
Patient: "No, none of that. Just the pounding headache."
Doctor: "Okay. Let's check your blood pressure. It's 130/85. Based on your symptoms, this sounds like a migraine. I'm going to prescribe Sumatriptan. Take it as soon as you feel a migraine starting. I also recommend you rest in a dark, quiet room."`;

export default function AiAssistedNotesPage({ enabled }: { enabled: boolean }) {
  const [result, setResult] = useState<GenerateClinicalNoteOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      transcript: defaultTranscript,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!enabled || isLoading) return;
    setIsLoading(true);
    setResult(null);
    try {
      const output = await generateClinicalNote(values);
      setResult(output);
    } catch (error) {
      // Do not log clinical text or provider errors in the browser.
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate clinical notes. Please check whether demo AI is configured and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>AI-Assisted Note Generation</CardTitle>
          <CardDescription>Paste the transcript of a patient encounter to automatically generate a SOAP note and other clinical documentation.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            {!enabled && <p role="status" className="mx-6 mb-4 rounded-lg border bg-muted p-3 text-sm">AI is disabled. Configure the server environment to enable fictional examples.</p>}
            <div className="mx-6 mb-4 space-y-3 rounded-lg border bg-secondary p-3 text-sm"><p>Experimental AI, disabled unless configured. Use fictional data only. Text is sent to the configured AI provider; outputs require independent clinician review.</p><label className="flex items-start gap-2"><input type="checkbox" required className="mt-1" /> I will submit fictional information only.</label></div>
            <CardContent>
              <FormField
                control={form.control}
                name="transcript"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Encounter Transcript</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste patient encounter transcript here..."
                        className="min-h-[300px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={!enabled || isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Note
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Generated Documentation</h2>
        {isLoading && (
          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center min-h-[300px]">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Generating clinical notes...</p>
            </CardContent>
          </Card>
        )}
        {result ? (
          <Tabs defaultValue="soap" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="soap"><FileText className="mr-2 h-4 w-4"/>SOAP Note</TabsTrigger>
              <TabsTrigger value="codes"><Pill className="mr-2 h-4 w-4"/>Codes</TabsTrigger>
              <TabsTrigger value="more"><ListChecks className="mr-2 h-4 w-4"/>More</TabsTrigger>
            </TabsList>
            <TabsContent value="soap">
              <Card>
                <CardContent className="p-6">
                  <pre className="whitespace-pre-wrap font-sans text-sm">{result.soapNote}</pre>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="codes">
              <div className="space-y-4">
                <Card>
                  <CardHeader><CardTitle>Suggested ICD Codes</CardTitle></CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {result.suggestedIcdCodes.map((code) => <Badge key={code}>{code}</Badge>)}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle>Suggested CPT Codes</CardTitle></CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {result.suggestedCptCodes.map((code) => <Badge variant="secondary" key={code}>{code}</Badge>)}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="more">
              <div className="space-y-4">
                <Card>
                  <CardHeader><CardTitle className="flex items-center"><AlertTriangle className="mr-2 h-5 w-5 text-destructive"/>Abnormal Findings</CardTitle></CardHeader>
                  <CardContent><p className="text-sm">{result.abnormalFindings}</p></CardContent>
                </Card>
                 <Card>
                  <CardHeader><CardTitle>Discharge Instructions</CardTitle></CardHeader>
                  <CardContent><p className="text-sm">{result.dischargeInstructions}</p></CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        ) : !isLoading && (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground min-h-[300px] flex items-center justify-center">
              <p>Generated notes and suggestions will appear here.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
