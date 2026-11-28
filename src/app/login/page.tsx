import Link from 'next/link';
import { Activity, ArrowLeft, LockKeyhole, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { login } from './actions';
import { demoConfigured } from '@/lib/session';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const ready = demoConfigured();
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <section className="hidden lg:flex flex-col justify-between bg-[#103b36] text-white p-14">
        <Link href="/" className="flex items-center gap-3 font-semibold text-xl"><Activity /> HealthCare+</Link>
        <div className="max-w-lg space-y-6">
          <span className="text-sm uppercase tracking-widest text-teal-200">A healthcare interface prototype</span>
          <h1 className="text-5xl font-semibold tracking-tight leading-tight">A clearer view of the care journey.</h1>
          <p className="text-teal-100 leading-relaxed">Explore patient and clinical workflows using fictional information in an isolated demonstration.</p>
        </div>
        <p className="text-sm text-teal-100">No real medical records or clinical services.</p>
      </section>
      <section className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md space-y-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to overview</Link>
          <div className="space-y-2"><div className="inline-flex rounded-xl bg-secondary p-3 text-primary"><LockKeyhole /></div><h1 className="text-3xl font-semibold tracking-tight">Access your demo workspace</h1><p className="text-muted-foreground">Choose a workspace and enter its operator-configured access code.</p></div>
          {!ready && <p role="status" className="rounded-lg border bg-card p-4 text-sm">Demo access is not configured. See the repository README for setup instructions.</p>}
          {error && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">{error === 'limited' ? 'Too many attempts. Try again in a minute.' : 'Unable to sign in. Check your workspace and access code.'}</p>}
          <form action={login} className="space-y-5">
            <fieldset className="space-y-2"><legend className="text-sm font-medium">Workspace</legend><div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-2 rounded-lg border bg-card p-4 text-sm"><input type="radio" name="role" value="patient" defaultChecked /> Patient</label>
              <label className="flex items-center gap-2 rounded-lg border bg-card p-4 text-sm"><input type="radio" name="role" value="admin" /> Clinical team</label>
            </div></fieldset>
            <div className="space-y-2"><label htmlFor="code" className="text-sm font-medium">Access code</label><input id="code" name="code" type="password" required minLength={16} maxLength={256} autoComplete="current-password" className="flex h-12 w-full rounded-lg border bg-card px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></div>
            <Button type="submit" disabled={!ready} className="h-12 w-full">Enter workspace</Button>
          </form>
          <p className="flex gap-2 text-xs leading-relaxed text-muted-foreground"><ShieldCheck className="h-4 w-4 shrink-0" /> Use fictional data only. Access codes are not individual medical accounts.</p>
        </div>
      </section>
    </main>
  );
}
