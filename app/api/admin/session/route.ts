import { authConfigured, checkPassword, guard, isAuthed, makeToken, sessionCookie } from '../../../../lib/auth';

let fails = 0, lastFail = 0;

export async function GET(req: Request) {
  if (!authConfigured()) return Response.json({ configured: false, authed: false });
  return Response.json({ configured: true, authed: isAuthed(req) });
}
export async function POST(req: Request) {
  if (!authConfigured()) return Response.json({ error: 'Admin is not set up yet.' }, { status: 503 });
  if (Date.now() - lastFail < 60_000 && fails >= 8) return Response.json({ error: 'Too many tries. Wait a minute.' }, { status: 429 });
  let b: any; try { b = await req.json(); } catch { return Response.json({ error: 'Bad request.' }, { status: 400 }); }
  if (typeof b.password !== 'string' || !checkPassword(b.password)) {
    fails = Date.now() - lastFail < 60_000 ? fails + 1 : 1; lastFail = Date.now();
    await new Promise(r => setTimeout(r, 700));
    return Response.json({ error: 'Wrong password.' }, { status: 401 });
  }
  fails = 0;
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json', 'Set-Cookie': sessionCookie(makeToken()) } });
}
export async function DELETE() {
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json', 'Set-Cookie': sessionCookie('', true) } });
}
