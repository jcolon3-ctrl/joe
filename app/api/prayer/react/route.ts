import { dbJson, dbReady } from '../../../../lib/db';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const hits = new Map<string, number[]>(); // best-effort rate limit per visitor

export async function POST(req: Request) {
  if (!dbReady()) return Response.json({ error: 'Not connected.' }, { status: 503 });
  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 60_000);
  if (recent.length >= 20) return Response.json({ error: 'Slow down a little.' }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: any; try { b = await req.json(); } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (typeof b.id !== 'string' || !UUID.test(b.id)) return Response.json({ error: 'Invalid request.' }, { status: 400 });
  try {
    const count = await dbJson<number>('rpc/increment_prayed', { method: 'POST', body: JSON.stringify({ pid: b.id }) });
    return Response.json({ count: typeof count === 'number' ? count : 0 });
  } catch { return Response.json({ error: 'Could not save.' }, { status: 502 }); }
}
