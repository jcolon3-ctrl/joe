// Tiny Supabase REST helper. Server-side only (uses the secret service key).
export function dbReady(): boolean {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
export function dbFetch(path: string, init: RequestInit = {}) {
  const url = process.env.SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    cache: 'no-store',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(init.headers || {}) }
  });
}
export async function dbJson<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await dbFetch(path, init);
  if (!res.ok) throw new Error(`db ${res.status}`);
  if (res.status === 204) return null as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}
export function publicStorageUrl(name: string) {
  return `${process.env.SUPABASE_URL}/storage/v1/object/public/photos/${name}`;
}
