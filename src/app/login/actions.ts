'use server';

import { redirect } from 'next/navigation';
import { clearSession, startSession } from '@/lib/session';
import { isRole } from '@/lib/session-token';
import { takeAttempt } from '@/lib/rate-limit';

export async function login(form: FormData) {
  const role = form.get('role'), code = form.get('code');
  if (!takeAttempt('login:global', 20, 60_000)) redirect('/login?error=limited');
  if (!isRole(role) || typeof code !== 'string' || !(await startSession(role, code))) redirect('/login?error=invalid');
  redirect(role === 'patient' ? '/patient' : '/dashboard');
}

export async function logout() {
  await clearSession();
  redirect('/login');
}
