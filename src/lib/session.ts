import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createToken, verifyToken, SESSION_SECONDS, safeEqual, type Role } from './session-token';

const COOKIE = 'healthcare_demo_session';
const secret = () => process.env.SESSION_SECRET || '';
const accessCode = (role: Role) => role === 'admin' ? process.env.DEMO_CLINICIAN_CODE : process.env.DEMO_PATIENT_CODE;

export function demoConfigured() {
  const patient = accessCode('patient') || '', clinician = accessCode('admin') || '';
  return secret().length >= 32 && patient.length >= 16 && clinician.length >= 16 && patient !== clinician;
}

export async function startSession(role: Role, code: string) {
  if (!demoConfigured() || code.length > 256 || !safeEqual(code, accessCode(role) || '')) return false;
  (await cookies()).set(COOKIE, createToken(role, secret()), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: SESSION_SECONDS,
  });
  return true;
}

export async function readSession() {
  if (!demoConfigured()) return null;
  return verifyToken((await cookies()).get(COOKIE)?.value, secret());
}

export async function clearSession() {
  (await cookies()).delete(COOKIE);
}

export async function requirePageRole(role: Role) {
  const session = await readSession();
  if (!session) redirect('/login');
  if (session.role !== role) redirect(session.role === 'patient' ? '/patient' : '/dashboard');
  return session;
}
