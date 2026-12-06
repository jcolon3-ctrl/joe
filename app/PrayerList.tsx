'use client';
import { useEffect, useState } from 'react';

type P = { id?: string; trip: string; text: string; count?: number };
const KEY = 'ma_prayed';
const LABEL: Record<string, string> = { brazil: 'BRAZIL · MAY 2027', spain: 'SPAIN · JULY 2027', general: 'GENERAL' };

export default function PrayerList({ items, live }: { items: P[]; live: boolean }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* ignore */ } }, []);

  async function pray(id: string) {
    if (done.includes(id)) return;
    const next = [...done, id]; setDone(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
    try {
      const r = await fetch('/api/prayer/react', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
      const d = await r.json();
      if (r.ok && typeof d.count === 'number') setCounts(c => ({ ...c, [id]: d.count }));
    } catch { /* keep the optimistic state */ }
  }

  return <div className="prayerGrid">{items.map((p, i) => {
    const n = p.id ? (counts[p.id] ?? p.count ?? 0) : 0;
    const prayed = !!p.id && done.includes(p.id);
    return <div key={p.id || i}>
      <span className="eyebrow">{LABEL[p.trip] || p.trip.toUpperCase()}</span>
      <p>{p.text}</p>
      {live && p.id && <button type="button" className={`prayBtn${prayed ? ' on' : ''}`} onClick={() => pray(p.id!)} disabled={prayed}>{prayed ? '🙏 Thank you for praying' : '🙏 I prayed'}{n > 0 ? ` · ${n}` : ''}</button>}
    </div>;
  })}</div>;
}
