/**
 * Three submissions per hour, per key (a hashed IP).
 *
 * This lives in process memory, so it is correct for a single instance and
 * resets on restart. If the studio ever runs more than one container, move it
 * to Redis — a limit that resets is still far better than none.
 */
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 3;

const hits = new Map<string, number[]>();

export function allowRequest(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= LIMIT) {
    hits.set(key, recent);
    return false;
  }

  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 500) {
    for (const [candidate, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) {
        hits.delete(candidate);
      }
    }
  }

  return true;
}
