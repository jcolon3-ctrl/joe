'use client';
import { useCallback, useEffect, useState } from 'react';
import { countGifts } from '../PledgeForm';

type Tab = 'prayer' | 'updates' | 'pledges';
const post = (url: string, method: string, body: unknown) =>
  fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('x'))), 'image/jpeg', 0.85));
}

export default function AdminApp() {
  const [state, setState] = useState<'loading' | 'off' | 'login' | 'ready'>('loading');
  const [tab, setTab] = useState<Tab>('prayer');
  const [data, setData] = useState<any>({ dbReady: true, prayers: [], updates: [], pledges: [] });
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  // forms
  const [pTrip, setPTrip] = useState('brazil'); const [pText, setPText] = useState('');
  const [uDate, setUDate] = useState(''); const [uTitle, setUTitle] = useState(''); const [uBody, setUBody] = useState('');
  const [uPhoto, setUPhoto] = useState(''); const [uPub, setUPub] = useState(true);

  const load = useCallback(async () => {
    const r = await fetch('/api/admin/data'); 
    if (r.status === 401) { setState('login'); return; }
    const d = await r.json();
    if (!r.ok) { setMsg(d.error || 'Could not load.'); setState('ready'); return; }
    setData(d); setState('ready');
  }, []);

  useEffect(() => { (async () => {
    const r = await fetch('/api/admin/session'); const d = await r.json();
    if (!d.configured) setState('off'); else if (!d.authed) setState('login'); else load();
  })().catch(() => setState('off')); }, [load]);

  async function act(fn: () => Promise<Response>, ok?: () => void) {
    setBusy(true); setMsg('');
    try { const r = await fn(); const d = await r.json().catch(() => ({})); if (r.ok) { ok?.(); await load(); } else setMsg(d.error || 'Something went wrong.'); }
    catch { setMsg('Network problem. Try again.'); }
    setBusy(false);
  }
  async function login(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg('');
    const r = await post('/api/admin/session', 'POST', { password: pw }); const d = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) { setPw(''); await load(); } else setMsg(d.error || 'Could not sign in.');
  }
  async function logout() { await fetch('/api/admin/session', { method: 'DELETE' }); setState('login'); }
  async function pickPhoto(f?: File) {
    if (!f) return; setBusy(true); setMsg('');
    try {
      const blob = await shrink(f); const fd = new FormData(); fd.append('file', new File([blob], 'photo.jpg', { type: 'image/jpeg' }));
      const r = await fetch('/api/admin/upload', { method: 'POST', body: fd }); const d = await r.json();
      if (r.ok) setUPhoto(d.url); else setMsg(d.error || 'Upload failed.');
    } catch { setMsg('Could not read that photo.'); }
    setBusy(false);
  }
  function csv() {
    const rows = [['Created', 'Name', 'Email', 'Trip', 'Frequency', 'Amount', 'First gift', 'Last gift', 'Verified'],
      ...data.pledges.map((p: any) => [p.created_at, p.name || '', p.email || '', p.trip, p.frequency, p.amount, p.start_date, p.end_date || '', p.verified_gift ? 'yes' : 'no'])];
    const t = rows.map(r => r.map((c: any) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv' })); a.download = 'pledges.csv'; a.click();
  }

  if (state === 'loading') return <p>Loading…</p>;
  if (state === 'off') return <div className="adminCard"><h1>Admin isn’t set up yet</h1><p>Add <b>ADMIN_PASSWORD</b> and <b>ADMIN_SECRET</b> in Vercel → Settings → Environment Variables, then redeploy. See ADMIN.md.</p></div>;
  if (state === 'login') return <form className="adminCard" onSubmit={login}><h1>Admin sign in</h1>
    <label>Password<input type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" autoFocus /></label>
    <button className="adminBtn" disabled={busy || !pw}>Sign in</button>{msg && <p className="pledgeErr">{msg}</p>}</form>;

  const pledged = data.pledges.reduce((n: number, p: any) => n + Number(p.amount) * countGifts(p.frequency, p.start_date, p.end_date || p.start_date), 0);
  const verified = data.pledges.filter((p: any) => p.verified_gift).length;

  return <div className="adminCard wide">
    <div className="adminTop"><h1>Admin</h1><button className="adminBtn ghost" onClick={logout}>Sign out</button></div>
    {!data.dbReady && <p className="pledgeErr">The database isn’t connected yet, so nothing here can be saved. See ADMIN.md.</p>}
    {msg && <p className="pledgeErr" role="alert">{msg}</p>}
    <div className="chips">{(['prayer', 'updates', 'pledges'] as Tab[]).map(t => <button key={t} type="button" className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t === 'prayer' ? 'Prayer points' : t === 'updates' ? 'Updates' : `Pledges (${data.pledges.length})`}</button>)}</div>

    {tab === 'prayer' && <section>
      <form className="adminForm" onSubmit={e => { e.preventDefault(); act(() => post('/api/admin/prayer', 'POST', { trip: pTrip, text: pText }), () => setPText('')); }}>
        <h2>Add a prayer point</h2>
        <label>For<select value={pTrip} onChange={e => setPTrip(e.target.value)}><option value="brazil">Brazil (May 2027)</option><option value="spain">Spain (July 2027)</option><option value="general">General</option></select></label>
        <label>Prayer point<textarea rows={3} maxLength={500} value={pText} onChange={e => setPText(e.target.value)} /></label>
        <button className="adminBtn" disabled={busy || !pText.trim()}>Publish</button>
      </form>
      <h2>All prayer points</h2>
      {data.prayers.length === 0 && <p>None yet. The site shows its built-in ones until you add your own.</p>}
      {data.prayers.map((p: any) => <div key={p.id} className={`adminRow${p.archived ? ' dim' : ''}`}>
        <div><span className="eyebrow">{p.trip.toUpperCase()} · {p.prayed_count} prayed{p.archived ? ' · ARCHIVED' : ''}</span><p>{p.text}</p></div>
        <div className="rowBtns"><button onClick={() => act(() => post('/api/admin/prayer', 'PATCH', { id: p.id, archived: !p.archived }))}>{p.archived ? 'Restore' : 'Archive'}</button>
          <button onClick={() => confirm('Delete this prayer point for good?') && act(() => post('/api/admin/prayer', 'DELETE', { id: p.id }))}>Delete</button></div></div>)}
    </section>}

    {tab === 'updates' && <section>
      <form className="adminForm" onSubmit={e => { e.preventDefault(); act(() => post('/api/admin/updates', 'POST', { date: uDate, title: uTitle, body: uBody, photo: uPhoto, published: uPub }), () => { setUDate(''); setUTitle(''); setUBody(''); setUPhoto(''); }); }}>
        <h2>Post an update</h2>
        <label>Date label (optional, like MARCH 2027)<input value={uDate} maxLength={40} onChange={e => setUDate(e.target.value)} /></label>
        <label>Title<input value={uTitle} maxLength={120} onChange={e => setUTitle(e.target.value)} /></label>
        <label>Message<textarea rows={6} maxLength={5000} value={uBody} onChange={e => setUBody(e.target.value)} /></label>
        <label>Photo (optional)<input type="file" accept="image/*" onChange={e => pickPhoto(e.target.files?.[0])} /></label>
        {uPhoto && <p><img src={uPhoto} alt="" style={{ maxWidth: 200 }} /> <button type="button" onClick={() => setUPhoto('')}>Remove</button></p>}
        <label className="check"><input type="checkbox" checked={uPub} onChange={e => setUPub(e.target.checked)} /> Publish now</label>
        <button className="adminBtn" disabled={busy || !uTitle.trim() || !uBody.trim()}>Save update</button>
      </form>
      <h2>All updates</h2>
      {data.updates.length === 0 && <p>None yet. The site shows its built-in notes until you post your own.</p>}
      {data.updates.map((u: any) => <div key={u.id} className={`adminRow${u.published ? '' : ' dim'}`}>
        <div><span className="eyebrow">{u.date_label || ''}{u.published ? '' : ' · HIDDEN'}</span><h3>{u.title}</h3><p>{u.body.slice(0, 200)}{u.body.length > 200 ? '…' : ''}</p></div>
        <div className="rowBtns"><button onClick={() => act(() => post('/api/admin/updates', 'PATCH', { id: u.id, published: !u.published }))}>{u.published ? 'Hide' : 'Show'}</button>
          <button onClick={() => confirm('Delete this update for good?') && act(() => post('/api/admin/updates', 'DELETE', { id: u.id }))}>Delete</button></div></div>)}
    </section>}

    {tab === 'pledges' && <section>
      <p><b>{data.pledges.length}</b> pledges · about <b>${pledged.toLocaleString()}</b> pledged · <b>{verified}</b> marked as verified. Pledges are promises, not payments: check each gift on the SEU page or in Venmo before ticking Verified.</p>
      <button className="adminBtn ghost" onClick={csv} disabled={!data.pledges.length}>Download CSV</button>
      {data.pledges.map((p: any) => <div key={p.id} className="adminRow">
        <div><span className="eyebrow">{p.trip.toUpperCase()} · {p.frequency.toUpperCase()} · ${Number(p.amount).toLocaleString()}</span>
          <p>{p.name || 'No name'}{p.email ? ` · ${p.email}` : ''}<br />{p.start_date}{p.end_date ? ` → ${p.end_date}` : ''}</p></div>
        <div className="rowBtns"><label className="check"><input type="checkbox" checked={!!p.verified_gift} onChange={e => act(() => post('/api/admin/pledges', 'PATCH', { id: p.id, verified: e.target.checked }))} /> Verified</label>
          <button onClick={() => confirm('Delete this pledge for good?') && act(() => post('/api/admin/pledges', 'DELETE', { id: p.id }))}>Delete</button></div></div>)}
    </section>}
  </div>;
}
