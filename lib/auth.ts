import { createHash, createHmac, timingSafeEqual } from 'crypto';

const COOKIE = 'ma_admin';
const WEEK = 7 * 24 * 60 * 60 * 1000;

export function authConfigured(): boolean {
  return !!(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET && process.env.ADMIN_SECRET.length >= 16);
}
function mac(v: string) { return createHmac('sha256', process.env.ADMIN_SECRET || '').update(v).digest('hex'); }
function safeEq(a: string, b: string) {
  const x = createHash('sha256').update(a).digest(), y = createHash('sha256').update(b).digest();
  return timingSafeEqual(x, y);
}
export function checkPassword(pw: string): boolean {
  return authConfigured() && safeEq(pw, process.env.ADMIN_PASSWORD || '');
}
export function makeToken(now = Date.now()): string {
  const exp = String(now + WEEK);
  return `${exp}.${mac(exp)}`;
}
export function verifyToken(token: string | undefined, now = Date.now()): boolean {
  if (!token || !authConfigured()) return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < now) return false;
  return safeEq(sig, mac(exp));
}
export function readCookie(req: Request): string | undefined {
  const m = (req.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}
export function isAuthed(req: Request): boolean { return verifyToken(readCookie(req)); }
export function sessionCookie(token: string, clear = false): string {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `${COOKIE}=${clear ? '' : encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${clear ? 0 : WEEK / 1000}${secure}`;
}
// Returns a Response if the request must be refused, otherwise null.
export function guard(req: Request): Response | null {
  if (!authConfigured()) return Response.json({ error: 'Admin is not set up yet.' }, { status: 503 });
  if (!isAuthed(req)) return Response.json({ error: 'Please sign in.' }, { status: 401 });
  const ct = req.headers.get('content-type') || '';
  if (req.method !== 'GET' && !ct.includes('application/json') && !ct.includes('multipart/form-data')) {
    return Response.json({ error: 'Bad request.' }, { status: 400 });
  }
  return null;
}
