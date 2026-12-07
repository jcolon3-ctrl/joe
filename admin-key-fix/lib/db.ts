// Tiny Supabase REST helper. Server-side only (uses the secret key).
export function baseUrl(): string {
  // Forgive stray spaces, a trailing slash, or a pasted /rest/v1 on the end.
  return (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
}
function secretKey(): string { return (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim(); }

export function dbReady(): boolean { return !!(baseUrl() && secretKey()); }

// Old-style keys (start with eyJ) are JWTs and also go in Authorization.
// New-style keys (start with sb_secret_) must only be sent as the apikey header.
export function authHeaders(): Record<string, string> {
  const key = secretKey();
  const h: Record<string, string> = { apikey: key };
  if (key.startsWith('eyJ')) h.Authorization = `Bearer ${key}`;
  return h;
}

export function dbFetch(path: string, init: RequestInit = {}) {
  return fetch(`${baseUrl()}/rest/v1/${path}`, {
    ...init,
    cache: 'no-store',
    headers: { ...authHeaders(), 'Content-Type': 'application/json', ...(init.headers || {}) }
  });
}
export async function dbJson<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await dbFetch(path, init);
  if (!res.ok) {
    const detail = (await res.text().catch(() => '')).slice(0, 200);
    throw new Error(`db ${res.status}${detail ? `: ${detail}` : ''}`);
  }
  if (res.status === 204) return null as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}
export function publicStorageUrl(name: string) {
  return `${baseUrl()}/storage/v1/object/public/photos/${name}`;
}
