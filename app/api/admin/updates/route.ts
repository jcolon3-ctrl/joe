import { guard } from '../../../../lib/auth';
import { dbJson, dbReady } from '../../../../lib/db';

const UUID = /^[0-9a-f-]{36}$/i;
const clean = (v: any, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
// Only accept photos that came from this project's own storage.
function okPhoto(u: any) {
  return !u || (typeof u === 'string' && !!process.env.SUPABASE_URL && u.startsWith(`${process.env.SUPABASE_URL}/storage/v1/object/public/photos/`));
}

export async function POST(req: Request) {
  const denied = guard(req); if (denied) return denied;
  if (!dbReady()) return Response.json({ error: 'Database not connected.' }, { status: 503 });
  const b: any = await req.json().catch(() => ({}));
  const title = clean(b.title, 120), body = clean(b.body, 5000);
  if (!title || !body) return Response.json({ error: 'A title and message are required.' }, { status: 400 });
  if (!okPhoto(b.photo)) return Response.json({ error: 'Invalid photo.' }, { status: 400 });
  try {
    await dbJson('updates', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ title, body, date_label: clean(b.date, 40).toUpperCase() || null, photo_url: b.photo || null, published: b.published !== false }) });
    return Response.json({ ok: true });
  } catch { return Response.json({ error: 'Could not save.' }, { status: 502 }); }
}
export async function PATCH(req: Request) {
  const denied = guard(req); if (denied) return denied;
  const b: any = await req.json().catch(() => ({}));
  if (typeof b.id !== 'string' || !UUID.test(b.id) || typeof b.published !== 'boolean') return Response.json({ error: 'Bad request.' }, { status: 400 });
  try { await dbJson(`updates?id=eq.${b.id}`, { method: 'PATCH', body: JSON.stringify({ published: b.published }), headers: { Prefer: 'return=minimal' } }); return Response.json({ ok: true }); }
  catch { return Response.json({ error: 'Could not save.' }, { status: 502 }); }
}
export async function DELETE(req: Request) {
  const denied = guard(req); if (denied) return denied;
  const b: any = await req.json().catch(() => ({}));
  if (typeof b.id !== 'string' || !UUID.test(b.id)) return Response.json({ error: 'Bad request.' }, { status: 400 });
  try { await dbJson(`updates?id=eq.${b.id}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }); return Response.json({ ok: true }); }
  catch { return Response.json({ error: 'Could not delete.' }, { status: 502 }); }
}
