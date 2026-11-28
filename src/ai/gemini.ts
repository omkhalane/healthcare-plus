import { z } from 'zod';

export const validGeminiModel = (model: string) => /^gemini-[a-z0-9][a-z0-9.-]{0,63}$/.test(model);

const providerResponse = z.object({
  candidates: z.array(z.object({
    finishReason: z.string().optional(),
    content: z.object({ parts: z.array(z.object({ text: z.string().optional(), thought: z.boolean().optional() })).max(16) }),
  })).max(1),
});

// The provider supports a subset of JSON Schema. Length limits are still enforced locally.
function providerSchema(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(providerSchema);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).filter(([key]) => !['$schema', 'minLength', 'maxLength'].includes(key)).map(([key, item]) => [key, providerSchema(item)]));
  return value;
}

export async function generateJSON<T>(options: { instructions: string; input: unknown; schema: z.ZodType<T>; maxTokens?: number }, fetcher: typeof fetch = fetch): Promise<T> {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || '';
  if (!apiKey || !validGeminiModel(model)) throw new Error('AI is not configured');
  const request = await fetcher('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(30_000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: options.instructions }] },
      contents: [{ role: 'user', parts: [{ text: JSON.stringify(options.input) }] }],
      generationConfig: { candidateCount: 1, maxOutputTokens: options.maxTokens ?? 4096, responseMimeType: 'application/json', responseJsonSchema: providerSchema(z.toJSONSchema(options.schema)) },
    }),
  });
  if (!request.ok) throw new Error('AI provider unavailable');
  // Enforce the byte limit while streaming, not after allocating an unbounded response.
  const reader = request.body?.getReader();
  if (!reader) throw new Error('AI response unavailable');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let raw = '', bytes = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 200_000) throw new Error('AI response exceeded the size limit');
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
  } catch {
    await reader.cancel().catch(() => {});
    throw new Error('AI response could not be read safely');
  } finally {
    reader.releaseLock();
  }
  // Never expose provider response bodies or parser diagnostics to the caller.
  try {
    const candidate = providerResponse.parse(JSON.parse(raw)).candidates[0];
    if (!candidate || candidate.finishReason !== 'STOP') throw new Error('Incomplete response');
    const output = candidate.content.parts.filter(part => !part.thought).map(part => part.text || '').join('');
    return options.schema.parse(JSON.parse(output));
  } catch {
    throw new Error('AI response failed validation');
  }
}
