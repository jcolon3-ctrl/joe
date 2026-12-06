import { guard } from '../../../../lib/auth';
import { dbJson, dbReady } from '../../../../lib/db';

const UUID = /^[0-9a-f-]{36}$/i;
const TRIPS = ['brazil', 'spain', 'general'];

export async function POST(req: Request) {
  const denied = guard(req); if (denied) return denied;
  if (!dbReady()) return Response.json({ error: 'Database not connected.' }, { status: 503 });
  const b: any = await req.json().catch(() => ({}));
  const text = typeof b.text === 'string' ? b.text.trim().slice(0, 500) : '';
  if (!text || !TRIPS.includes(b.trip)) return Response.json({ error: 'Choose a trip and write the prayer point.' }, { status: 400 });
  try { await dbJson('prayer_points', { method: 'POST', body: JSON.stringify({ trip: b.trip, text }), headers: { Prefer: 'return=minimal' } }); return Response.json({ ok: true }); }
  catch { return Response.json({ error: 'Could not save.' }, { status: 502 }); }
}
export async function PATCH(req: Request) {
  const denied = guard(req); if (denied) return denied;
  const b: any = await req.json().catch(() => ({}));
  if (typeof b.id !== 'string' || !UUID.test(b.id) || typeof b.archived !== 'boolean') return Response.json({ error: 'Bad request.' }, { status: 400 });
  try { await dbJson(`prayer_points?id=eq.${b.id}`, { method: 'PATCH', body: JSON.stringify({ archived: b.archived }), headers: { Prefer: 'return=minimal' } }); return Response.json({ ok: true }); }
  catch { return Response.json({ error: 'Could not save.' }, { status: 502 }); }
}
export async function DELETE(req: Request) {
  const denied = guard(req); if (denied) return denied;
  const b: any = await req.json().catch(() => ({}));
  if (typeof b.id !== 'string' || !UUID.test(b.id)) return Response.json({ error: 'Bad request.' }, { status: 400 });
  try { await dbJson(`prayer_points?id=eq.${b.id}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }); return Response.json({ ok: true }); }
  catch { return Response.json({ error: 'Could not delete.' }, { status: 502 }); }
}
