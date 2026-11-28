'use client';

import { useState } from 'react';
import { checkSymptoms, type SymptomCheckerOutput } from '@/ai/flows/ai-symptom-checker';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function SymptomCheckerPage({ enabled }: { enabled: boolean }) {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<SymptomCheckerOutput | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy || !enabled) return;
    setBusy(true); setResult(null); setError('');
    try { setResult(await checkSymptoms({ symptoms: symptoms.trim() })); }
    catch { setError('The optional AI demo is unavailable. Do not rely on this tool for health decisions.'); }
    finally { setBusy(false); }
  }
  return <div className="space-y-6"><div><h1 className="text-3xl font-semibold tracking-tight">Symptom education</h1><p className="mt-2 text-muted-foreground">An experimental illustration of how symptom-related text can be organized for discussion with a healthcare professional.</p></div>
    <div role="note" className="rounded-lg border border-destructive/30 bg-card p-4 text-sm"><strong>Not for diagnosis or triage.</strong> If you may have a medical emergency, contact your local emergency services immediately. Do not wait for an AI response.</div>
    {!enabled && <p role="status" className="rounded-lg border bg-muted p-3 text-sm">AI is disabled. Configure the server environment to enable fictional examples.</p>}
    <div className="grid gap-6 lg:grid-cols-2"><Card><CardHeader><CardTitle>Fictional example</CardTitle></CardHeader><CardContent><form onSubmit={submit} className="space-y-4"><label htmlFor="symptoms" className="text-sm font-medium">Example symptoms</label><Textarea id="symptoms" value={symptoms} onChange={e=>setSymptoms(e.target.value)} required minLength={10} maxLength={2000} className="min-h-40" placeholder="Enter a fictional example, without identifying details."/><label className="flex items-start gap-2 text-sm text-muted-foreground"><input type="checkbox" required className="mt-1"/>I understand that fictional text is sent to the configured AI provider and that the output is not medical advice.</label><Button type="submit" disabled={!enabled || busy || symptoms.trim().length < 10}>{busy ? 'Generating…' : 'Generate example'}</Button>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}</form></CardContent></Card>
    <Card><CardHeader><CardTitle>Educational output</CardTitle></CardHeader><CardContent aria-live="polite" className="space-y-4 text-sm leading-relaxed">{result ? <><p className="font-medium">Topics to discuss with a qualified clinician</p><p className="whitespace-pre-wrap">{result.suggestedNextSteps}</p>{result.redFlagAlerts && <p className="whitespace-pre-wrap">{result.redFlagAlerts}</p>}<p className="text-muted-foreground">AI-generated, not clinically validated. No urgency score or confidence estimate is displayed.</p></> : <p className="text-muted-foreground">{busy ? 'Generating fictional example…' : 'No output yet.'}</p>}</CardContent></Card></div>
  </div>;
}
