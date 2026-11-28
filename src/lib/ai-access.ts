import { validGeminiModel } from '@/ai/gemini';
import { readSession } from './session';
import { takeAttempt } from './rate-limit';
import type { Role } from './session-token';

export function demoAIEnabled() {
  return process.env.ENABLE_DEMO_AI === 'true' && Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY) && validGeminiModel(process.env.GEMINI_MODEL || '');
}

export async function requireDemoAI(role: Role) {
  const session = await readSession();
  if (!session || session.role !== role) throw new Error('Unauthorized');
  if (!demoAIEnabled()) throw new Error('Demo AI is disabled');
  if (!takeAttempt('ai:global', 30, 60_000) || !takeAttempt('ai:' + session.id, 5, 60_000)) throw new Error('Request limit reached');
}
