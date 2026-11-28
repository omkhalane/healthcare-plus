// A bounded, per-process safeguard for this single-instance demo.
// Replace with a shared, persistent limiter before public or multi-instance use.
const buckets = new Map<string, { count: number; expires: number }>();

export function takeAttempt(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  for (const [id, value] of buckets) if (value.expires <= now) buckets.delete(id);
  let bucket = buckets.get(key);
  if (!bucket) {
    if (buckets.size >= 1000) return false;
    bucket = { count: 0, expires: now + windowMs };
    buckets.set(key, bucket);
  }
  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}
