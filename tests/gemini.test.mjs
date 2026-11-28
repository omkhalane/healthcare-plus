import { test } from 'node:test';
import assert from 'node:assert/strict';
import { z } from 'zod';
import { generateJSON, validGeminiModel } from '../src/ai/gemini.ts';

process.env.GEMINI_API_KEY = 'fictional-test-key';
process.env.GEMINI_MODEL = 'gemini-test';
const options = { instructions: 'Return fictional JSON', input: { demo: true }, schema: z.object({ answer: z.string().max(20) }) };

test('provider adapter uses fixed HTTPS host, header key, bounded JSON and validated output', async () => {
  const output = await generateJSON(options, async (url, init) => {
    assert.equal(url, 'https://generativelanguage.googleapis.com/v1beta/models/gemini-test:generateContent');
    assert.equal(init.headers['x-goog-api-key'], 'fictional-test-key');
    assert.equal(init.redirect, 'error');
    const body = JSON.parse(init.body);
    assert.equal(body.generationConfig.responseMimeType, 'application/json');
    assert.equal(body.generationConfig.responseJsonSchema.properties.answer.type, 'string');
    return Response.json({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: '{"answer":"ok"}' }] } }] });
  });
  assert.deepEqual(output, { answer: 'ok' });
});
test('provider adapter rejects incomplete, malformed or oversized outputs and invalid model IDs', async () => {
  for (const candidate of [
    { finishReason: 'MAX_TOKENS', content: { parts: [{ text: '{}' }] } },
    { finishReason: 'STOP', content: { parts: [{ text: '{"answer":1}' }] } },
    { finishReason: 'STOP', content: { parts: [{ text: JSON.stringify({ answer: 'a'.repeat(21) }) }] } },
  ]) await assert.rejects(generateJSON(options, async () => Response.json({ candidates: [candidate] })));
  assert.equal(validGeminiModel('https://evil.example'), false);
});

test('oversized streamed response is cancelled before further reads', async () => {
  let cancelled = false;
  const stream = new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(200001)); },
    cancel() { cancelled = true; }
  });
  await assert.rejects(generateJSON(options, async () => new Response(stream)), /could not be read safely/);
  assert.equal(cancelled, true);
});
test('invalid provider body does not appear in error messages', async () => {
  const marker = 'fictional internal provider diagnostic';
  await assert.rejects(generateJSON(options, async () => new Response(marker)), error => !error.message.includes(marker));
});
