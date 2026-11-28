import { requirePageRole } from '@/lib/session';
import { FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function MedicalRecordsPage() {
  await requirePageRole('patient');
  return <section className="space-y-6"><div><h1 className="text-3xl font-semibold tracking-tight">Medical records</h1><p className="mt-2 text-muted-foreground">No medical-record service is connected to this demo.</p></div><Card><CardHeader><CardTitle>Documents</CardTitle></CardHeader><CardContent className="flex flex-col items-center gap-3 py-16 text-center"><div className="rounded-full bg-secondary p-4"><FileText className="h-7 w-7 text-primary"/></div><h2 className="font-semibold">Records are unavailable</h2><p className="max-w-md text-sm text-muted-foreground">This project does not retrieve, store or upload real medical records. Do not enter or upload confidential patient information.</p></CardContent></Card></section>;
}
