import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { createToken } from '../src/lib/session-token.ts';

const secret = 'test-only-'.repeat(4);
const origin = 'http://127.0.0.1:9002';
const server = spawn(process.execPath, ['.next/standalone/server.js'], {
  stdio: 'inherit', env: { ...process.env, HOSTNAME: '127.0.0.1', PORT: '9002', SESSION_SECRET: secret, DEMO_PATIENT_CODE: 'fictional-patient-code', DEMO_CLINICIAN_CODE: 'fictional-clinician-code', ENABLE_DEMO_AI: 'false' },
});
const request = (path, role) => fetch(origin + path, { redirect: 'manual', headers: role ? { Cookie: 'healthcare_demo_session=' + createToken(role, secret) } : {} });
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try { if ((await request('/')).ok) { ready = true; break; } } catch {}
    await pause(500);
  }
  assert.ok(ready, 'Production server did not start');
  const home = await request('/');
  assert.equal(home.status, 200);
  assert.ok(home.headers.get('content-security-policy')?.includes("frame-ancestors 'none'"));
  for (const path of ['/patient','/patient/medical-records','/dashboard','/dashboard/notes','/dashboard/user-management']) {
    const response = await request(path);
    assert.ok([302, 303, 307, 308].includes(response.status), path + ' must redirect anonymous visitors');
    assert.ok(response.headers.get('location')?.includes('/login'));
  }
  const wrongRole = await request('/dashboard/notes', 'patient');
  assert.ok([302, 303, 307, 308].includes(wrongRole.status));
  assert.ok(wrongRole.headers.get('location')?.endsWith('/patient'));
  assert.equal((await request('/patient','patient')).status, 200);
  assert.equal((await request('/dashboard','admin')).status, 200);
  const ai = await request('/patient/symptom-checker','patient');
  assert.equal(ai.status, 200);
  assert.match(await ai.text(), /AI is disabled/);
  console.log('Production HTTP smoke checks passed.');
} finally { server.kill('SIGTERM'); }
