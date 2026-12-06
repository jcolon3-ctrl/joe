import { guard } from '../../../../lib/auth';
import { dbJson } from '../../../../lib/db';

const UUID = /^[0-9a-f-]{36}$/i;

export async function PATCH(req: Request) {
  const denied = guard(req); if (denied) return denied;
  const b: any = await req.json().catch(() => ({}));
  if (typeof b.id !== 'string' || !UUID.test(b.id) || typeof b.verified !== 'boolean') return Response.json({ error: 'Bad request.' }, { status: 400 });
  try { await dbJson(`pledges?id=eq.${b.id}`, { method: 'PATCH', body: JSON.stringify({ verified_gift: b.verified }), headers: { Prefer: 'return=minimal' } }); return Response.json({ ok: true }); }
  catch { return Response.json({ error: 'Could not save.' }, { status: 502 }); }
}
export async function DELETE(req: Request) {
  const denied = guard(req); if (denied) return denied;
  const b: any = await req.json().catch(() => ({}));
  if (typeof b.id !== 'string' || !UUID.test(b.id)) return Response.json({ error: 'Bad request.' }, { status: 400 });
  try { await dbJson(`pledges?id=eq.${b.id}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }); return Response.json({ ok: true }); }
  catch { return Response.json({ error: 'Could not delete.' }, { status: 502 }); }
}
