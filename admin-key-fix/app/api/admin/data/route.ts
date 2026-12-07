import { guard } from '../../../../lib/auth';
import { dbJson, dbReady } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const denied = guard(req); if (denied) return denied;
  if (!dbReady()) return Response.json({ dbReady: false, prayers: [], updates: [], pledges: [] });
  try {
    const [prayers, updates, pledges] = await Promise.all([
      dbJson<any[]>('prayer_points?order=created_at.desc&limit=200'),
      dbJson<any[]>('updates?order=created_at.desc&limit=200'),
      dbJson<any[]>('pledges?order=created_at.desc&limit=1000')
    ]);
    return Response.json({ dbReady: true, prayers, updates, pledges });
  } catch (e: any) { return Response.json({ error: `Could not load data (${e?.message || 'unknown error'}). Check the Supabase URL and key in Vercel, and that the setup SQL ran.` }, { status: 502 }); }
}
