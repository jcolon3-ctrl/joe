import { guard } from '../../../../lib/auth';
import { dbReady, publicStorageUrl } from '../../../../lib/db';

const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

export async function POST(req: Request) {
  const denied = guard(req); if (denied) return denied;
  if (!dbReady()) return Response.json({ error: 'Database not connected.' }, { status: 503 });
  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!file || typeof file === 'string') return Response.json({ error: 'No photo received.' }, { status: 400 });
  const ext = TYPES[(file as File).type];
  if (!ext) return Response.json({ error: 'Use a JPG, PNG or WebP photo.' }, { status: 400 });
  if ((file as File).size > 4_000_000) return Response.json({ error: 'Photo is too big. Try a smaller one.' }, { status: 413 });
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const res = await fetch(`${process.env.SUPABASE_URL}/storage/v1/object/photos/${name}`, {
    method: 'POST',
    headers: { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': (file as File).type },
    body: Buffer.from(await (file as File).arrayBuffer())
  });
  if (!res.ok) return Response.json({ error: 'Upload failed. Did you run the setup SQL?' }, { status: 502 });
  return Response.json({ url: publicStorageUrl(name) });
}
