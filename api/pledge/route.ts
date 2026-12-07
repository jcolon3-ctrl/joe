import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
const FREQS = ['weekly', 'biweekly', 'monthly']; // recurring only
const TRIPS = ['brazil', 'spain'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: Request) {
  let b: any;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const amount = Number(b.amount);
  const remind = b.remind === true;
  const email = typeof b.email === 'string' ? b.email.trim().slice(0, 120) : '';
  const name = typeof b.name === 'string' ? b.name.trim().slice(0, 80) : '';
  if (!TRIPS.includes(b.trip) || !FREQS.includes(b.frequency)) return NextResponse.json({ error: 'Invalid choice.' }, { status: 400 });
  if (!(amount >= 1 && amount <= 10000)) return NextResponse.json({ error: 'Amount must be between $1 and $10,000.' }, { status: 400 });
  if (!DATE.test(b.startDate) || (b.endDate !== null && !DATE.test(b.endDate))) return NextResponse.json({ error: 'Invalid dates.' }, { status: 400 });
  if (b.endDate && b.endDate > '2027-04-15') return NextResponse.json({ error: 'End date must be on or before April 15, 2027.' }, { status: 400 });
  if (remind && !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: 'Pledge saving is not connected yet.' }, { status: 503 });

  const res = await fetch(`${url}/rest/v1/pledges`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ trip: b.trip, frequency: b.frequency, amount, start_date: b.startDate, end_date: b.endDate, name: name || null, email: remind ? email : null, remind })
  });
  if (!res.ok) return NextResponse.json({ error: 'Could not save your pledge. Please try again.' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
