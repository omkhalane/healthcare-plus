import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createToken, verifyToken, SESSION_SECONDS, safeEqual, validDemoConfig } from '../src/lib/session-token.ts';
import { takeAttempt } from '../src/lib/rate-limit.ts';

const secret = 'test-only-'.repeat(4), now = 1_700_000_000_000;
test('signed session verifies with expected role and unique session ID', () => {
  const first = verifyToken(createToken('patient', secret, now), secret, now);
  const second = verifyToken(createToken('admin', secret, now), secret, now);
  assert.equal(first.role, 'patient');
  assert.equal(second.role, 'admin');
  assert.notEqual(first.id, second.id);
});
test('rejects tampering, expiry, wrong secrets, malformed and missing tokens', () => {
  const token = createToken('patient', secret, now);
  const [, signature] = token.split('.');
  const forged = Buffer.from(JSON.stringify({ role: 'admin', exp: now, id: 'x' })).toString('base64url') + '.' + signature;
  for (const invalid of [forged, token + 'x', '', undefined, 'garbage']) assert.equal(verifyToken(invalid, secret, now), null);
  assert.equal(verifyToken(token, secret, now + SESSION_SECONDS * 1000), null);
  assert.equal(verifyToken(token, 'other-secret-'.repeat(4), now), null);
  assert.throws(() => createToken('admin', 'short', now));
  assert.equal(safeEqual('a', 'b'), false);
});
test('limiter blocks excess attempts and resets after expiry', () => {
  assert.equal(takeAttempt('test', 2, 100, now), true);
  assert.equal(takeAttempt('test', 2, 100, now), true);
  assert.equal(takeAttempt('test', 2, 100, now), false);
  assert.equal(takeAttempt('test', 2, 100, now + 100), true);
});

test('rejects shared signing secrets, duplicate or oversized access codes', () => {
  const a = 'a'.repeat(32), b = 'b'.repeat(32), c = 'c'.repeat(32);
  assert.equal(validDemoConfig(a,b,c), true);
  assert.equal(validDemoConfig(a,a,c), false);
  assert.equal(validDemoConfig(a,b,a), false);
  assert.equal(validDemoConfig(a,b,b), false);
  assert.equal(validDemoConfig(a,'short',c), false);
  assert.equal(validDemoConfig(a,b,'x'.repeat(257)), false);
  assert.equal(verifyToken(createToken('admin',a,now+10000),a,now), null);
});
