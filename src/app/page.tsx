import Link from 'next/link';
import { GitHubLink } from '@/components/github-link';
import { Activity, ArrowRight, CalendarDays, ClipboardList, FileText, HeartPulse, ShieldCheck, Stethoscope, Video } from 'lucide-react';

const modules = [
  { icon: HeartPulse, title: 'Patient workspace', text: 'Explore sample appointments, medication lists and care-team navigation.' },
  { icon: CalendarDays, title: 'Scheduling', text: 'Practice scheduling and conflict checks with fictional appointments.' },
  { icon: ClipboardList, title: 'Clinical workspace', text: 'Review sample patient lists and manage temporary tasks.' },
  { icon: FileText, title: 'AI note drafting', text: 'Optional AI experiments for fictional encounters, subject to clinician review.' },
  { icon: Stethoscope, title: 'Symptom education', text: 'Explore a non-diagnostic, optional AI demonstration.' },
  { icon: Video, title: 'Device preview', text: 'Test camera and microphone controls locally, without a remote call.' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b bg-card"><div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-xl"><span className="rounded-xl bg-primary p-2 text-primary-foreground"><Activity className="h-5 w-5" /></span> HealthCare+</Link>
        <nav aria-label="Main navigation" className="flex items-center gap-5"><a href="#features" className="hidden text-sm text-muted-foreground hover:text-primary sm:block">Features</a><GitHubLink className="text-sm font-medium hover:text-primary" /><a href="/demo/index.html" className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground">Open demo</a></nav>
      </div></header>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:py-24">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-primary"><span className="h-2 w-2 rounded-full bg-primary" /> Healthcare workflow prototype</div>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">Care workflows, <span className="text-primary">thoughtfully connected.</span></h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">A single demonstration of patient and clinical-team interfaces, designed to explore scheduling, documentation and everyday healthcare workflows.</p>
          <div className="flex flex-wrap gap-3"><a href="/demo/index.html" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground">Try public demo <ArrowRight className="h-4 w-4" /></a><Link href="/login" className="rounded-lg border bg-card px-5 py-3 font-medium">Private workspace</Link></div>
          <p className="text-sm text-muted-foreground">Educational prototype · Fictional data only · No clinical service</p>
        </div>
        <div className="rounded-[28px] bg-[#dcebe5] p-4 sm:p-7">
          <div className="overflow-hidden rounded-2xl border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b px-5 py-4"><div className="flex items-center gap-2 text-sm font-semibold"><Activity className="h-5 w-5 text-primary" /> Workspace preview</div><span className="rounded-full bg-secondary px-3 py-1 text-xs text-primary">Illustration</span></div>
            <div className="space-y-5 p-5 sm:p-7">
              <div><p className="text-xs uppercase tracking-widest text-muted-foreground">Overview</p><h2 className="mt-1 text-2xl font-semibold">Your care workspace</h2></div>
              <div className="grid grid-cols-2 gap-3">{[{label:'Appointments',value:'04',icon:CalendarDays},{label:'Open tasks',value:'03',icon:ClipboardList}].map(item=><div key={item.label} className="rounded-xl border bg-background p-4"><item.icon className="mb-3 h-5 w-5 text-primary"/><p className="text-2xl font-semibold">{item.value}</p><p className="text-xs text-muted-foreground">{item.label}</p></div>)}</div>
              <div className="rounded-xl border p-4"><p className="mb-4 text-sm font-semibold">Example schedule</p>{['09:00 · Follow-up','10:30 · Consultation','13:00 · Documentation'].map(label=><div key={label} className="flex items-center gap-3 border-t py-3 text-sm"><span className="h-2 w-2 rounded-full bg-primary"/>{label}</div>)}</div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="border-y bg-card"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8"><p className="text-sm font-medium text-primary">Inside the project</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Two workspaces. Six core modules.</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{modules.map(m=><article key={m.title} className="rounded-xl border bg-background p-6"><m.icon className="mb-4 h-6 w-6 text-primary"/><h3 className="font-semibold">{m.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p></article>)}</div></div></section>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8"><div className="flex gap-4 rounded-xl border bg-card p-6"><ShieldCheck className="h-6 w-6 shrink-0 text-primary"/><div><h2 className="font-semibold">Built for demonstration, not medical use</h2><p className="mt-1 text-sm leading-relaxed text-muted-foreground">No real patient information, emergency care, messaging, video consultations or connected medical records. AI features are off by default and are not validated for clinical decisions.</p></div></div></section>
      <footer className="border-t bg-card"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-7 text-sm text-muted-foreground sm:px-8"><span>HealthCare+ · Public portfolio project</span><GitHubLink className="hover:text-primary" label="View repository" /></div></footer>
    </main>
  );
}
