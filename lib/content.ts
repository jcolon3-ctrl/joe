import { dbJson, dbReady } from './db';
import { staticUpdates } from '../content/updates';
import { staticPrayers } from '../content/prayer';

export type Update = { id?: string; date: string; title: string; text: string; photo?: string | null };
export type Prayer = { id?: string; trip: string; text: string; count?: number };

export async function getUpdates(): Promise<{ items: Update[]; live: boolean }> {
  if (dbReady()) {
    try {
      const rows = await dbJson<any[]>('updates?published=eq.true&order=created_at.desc&limit=50');
      if (rows && rows.length) return { live: true, items: rows.map(r => ({ id: r.id, date: r.date_label || '', title: r.title, text: r.body, photo: r.photo_url })) };
      return { live: true, items: staticUpdates };
    } catch { /* fall through to the built-in notes */ }
  }
  return { live: false, items: staticUpdates };
}

export async function getPrayers(): Promise<{ items: Prayer[]; live: boolean }> {
  if (dbReady()) {
    try {
      const rows = await dbJson<any[]>('prayer_points?archived=eq.false&order=created_at.desc&limit=50');
      if (rows && rows.length) return { live: true, items: rows.map(r => ({ id: r.id, trip: r.trip, text: r.text, count: r.prayed_count })) };
      return { live: true, items: staticPrayers.map(p => ({ ...p })) };
    } catch { /* fall through */ }
  }
  return { live: false, items: staticPrayers.map(p => ({ ...p })) };
}
