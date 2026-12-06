'use client';
import { useMemo, useState } from 'react';

type Freq = 'once' | 'weekly' | 'biweekly' | 'monthly';
type Trip = 'brazil' | 'spain';

const LINKS: Record<Trip, string> = {
  brazil: 'https://seumissions.managedmissions.com/MyTrip/josephcolon4',
  spain: 'https://seumissions.managedmissions.com/MyTrip/josephcolon1'
};
const FREQS: { id: Freq; label: string }[] = [
  { id: 'once', label: 'Give once' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'biweekly', label: 'Every 2 weeks' },
  { id: 'monthly', label: 'Monthly' }
];
const END_MAX = '2027-04-15';

function iso(d: Date) { return d.toISOString().slice(0, 10); }
function parse(s: string) { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); }

export function countGifts(freq: Freq, start: string, end: string): number {
  if (freq === 'once') return 1;
  if (!start || !end) return 0;
  const s = parse(start), e = parse(end);
  if (e < s) return 0;
  let n = 0;
  if (freq === 'monthly') {
    for (let i = 0; ; i++) {
      const d = new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth() + i, 1));
      const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
      d.setUTCDate(Math.min(s.getUTCDate(), last));
      if (d > e) break;
      n++;
    }
    return n;
  }
  const step = freq === 'weekly' ? 7 : 14;
  return Math.floor((e.getTime() - s.getTime()) / 86400000 / step) + 1;
}

export default function PledgeForm() {
  const today = iso(new Date());
  const [trip, setTrip] = useState<Trip>('brazil');
  const [freq, setFreq] = useState<Freq>('monthly');
  const [amount, setAmount] = useState('25');
  const [start, setStart] = useState(today);
  const [end, setEnd] = useState(END_MAX);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [remind, setRemind] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [saved, setSaved] = useState(true);
  const [error, setError] = useState('');

  const amt = Number(amount);
  const gifts = useMemo(() => countGifts(freq, start, end), [freq, start, end]);
  const total = amt > 0 ? amt * gifts : 0;
  const valid = amt >= 1 && gifts > 0 && (!remind || /^\S+@\S+\.\S+$/.test(email));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setStatus('sending'); setError('');
    try {
      const res = await fetch('/api/pledge', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trip, frequency: freq, amount: amt, startDate: start, endDate: freq === 'once' ? null : end, name, email: remind ? email : '', remind, website })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setSaved(true); setStatus('done'); }
      else if (res.status === 503) { setSaved(false); setStatus('done'); }
      else { setError(data.error || 'Something went wrong. Please try again.'); setStatus('error'); }
    } catch { setError('Network problem. Please try again.'); setStatus('error'); }
  }

  const freqText = FREQS.find(f => f.id === freq)!.label.toLowerCase();

  if (status === 'done') return (
    <div className="pledge pledgeDone">
      <p className="eyebrow">THANK YOU</p>
      <h3>{saved ? 'Your pledge is recorded.' : 'Almost there.'}</h3>
      <p>{saved ? '' : 'Pledge saving is not switched on yet, so nothing was stored. '}A pledge is a commitment, not a payment. To actually give{freq !== 'once' ? ` ${freqText}` : ''}, finish on the official SEU page and choose the same frequency{freq !== 'once' ? ' and end date' : ''} there.</p>
      <a className="cta pledgeCta" href={LINKS[trip]} target="_blank" rel="noreferrer">CONTINUE TO SEU {trip.toUpperCase()} GIVING <span>↗</span></a>
      <p className="smallNote">Prefer Venmo? Send to <strong>@joe_Co2315</strong>. Venmo can’t repeat gifts automatically, so you’d send each one yourself.</p>
    </div>
  );

  return (
    <form className="pledge" onSubmit={submit}>
      <p className="eyebrow">MAKE A PLEDGE</p>
      <h3>Choose how you’d like to give</h3>
      <fieldset><legend>Trip</legend><div className="chips">
        <button type="button" className={trip === 'brazil' ? 'on' : ''} onClick={() => setTrip('brazil')}>Brazil</button>
        <button type="button" className={trip === 'spain' ? 'on' : ''} onClick={() => setTrip('spain')}>Spain</button>
      </div></fieldset>
      <fieldset><legend>How often</legend><div className="chips">
        {FREQS.map(f => <button type="button" key={f.id} className={freq === f.id ? 'on' : ''} onClick={() => setFreq(f.id)}>{f.label}</button>)}
      </div></fieldset>
      <label>Amount per gift (USD)<input type="number" min="1" max="10000" step="1" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} /></label>
      {freq !== 'once' && <div className="dates">
        <label>First gift<input type="date" min={today} max={END_MAX} value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>Last gift by<input type="date" min={start || today} max={END_MAX} value={end} onChange={e => setEnd(e.target.value)} /></label>
      </div>}
      <p className="pledgeTotal">{valid ? (freq === 'once' ? `One gift of $${amt.toLocaleString()}` : `${gifts} gifts × $${amt.toLocaleString()} = $${total.toLocaleString()} through ${parse(end).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}`) : 'Enter an amount and valid dates.'}</p>
      <label>Your name (optional)<input type="text" maxLength={80} value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label>
      <label className="check"><input type="checkbox" checked={remind} onChange={e => setRemind(e.target.checked)} /> Email me a reminder with the giving link</label>
      {remind && <label>Email<input type="email" maxLength={120} value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required /></label>}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={e => setWebsite(e.target.value)} />
      <button className="cta pledgeCta" type="submit" disabled={!valid || status === 'sending'}>{status === 'sending' ? 'SAVING…' : 'PLEDGE & CONTINUE'} <span>↗</span></button>
      {error && <p className="pledgeErr" role="alert">{error}</p>}
      <p className="smallNote">A pledge is a promise of intent, not a payment. Never enter card or bank details here. Gifts are made on the official SEU page.</p>
    </form>
  );
}
