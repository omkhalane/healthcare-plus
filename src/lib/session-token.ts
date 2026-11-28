import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export type Role = 'patient' | 'admin';
export type Session = { role: Role; exp: number; id: string };
export const SESSION_SECONDS = 60 * 60 * 2;
export const isRole = (value: unknown): value is Role => value === 'patient' || value === 'admin';
const sign = (body: string, secret: string) => createHmac('sha256', secret).update(body).digest('base64url');

export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a), right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createToken(role: Role, secret: string, now = Date.now()): string {
  if (!isRole(role) || secret.length < 32) throw new Error('Invalid session configuration');
  const body = Buffer.from(JSON.stringify({ role, exp: Math.floor(now / 1000) + SESSION_SECONDS, id: randomBytes(18).toString('base64url') })).toString('base64url');
  return body + '.' + sign(body, secret);
}

export function verifyToken(token: string | undefined, secret: string, now = Date.now()): Session | null {
  if (!token || token.length > 1024 || secret.length < 32) return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 2 || !safeEqual(parts[1], sign(parts[0], secret))) return null;
    const s = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    if (!isRole(s.role) || !Number.isSafeInteger(s.exp) || s.exp <= Math.floor(now / 1000) || typeof s.id !== 'string' || !/^[A-Za-z0-9_-]{24}$/.test(s.id)) return null;
    return { role: s.role, exp: s.exp, id: s.id };
  } catch { return null; }
}
