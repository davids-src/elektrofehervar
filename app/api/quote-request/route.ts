import { NextResponse } from 'next/server';
import { sendQuoteNotification } from '@/lib/email-notification';
import { quoteRequestSchema } from '@/lib/quote-schema';

export const dynamic = 'force-dynamic';

const RATE_WINDOW_MS = 60 * 60 * 1000;
const MAX_QUOTES_PER_IP = 5;
const quoteHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  if (ip === 'unknown') return false;
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (quoteHits.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= MAX_QUOTES_PER_IP) {
    quoteHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  quoteHits.set(ip, recent);
  if (quoteHits.size > 1000) {
    for (const [key, timestamps] of Array.from(quoteHits.entries())) {
      if (timestamps.every((ts) => ts <= cutoff)) {
        quoteHits.delete(key);
      }
    }
  }
  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Érvénytelen kérés.' }, { status: 400 });
  }

  const parsed = quoteRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Kérjük, ellenőrizze a megadott adatokat.', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot: bots filling every field are silently accepted and dropped.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  // Spam protection: max 5 submissions per IP per rolling hour.
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Túl sok elküldött kérés rövid időn belül. Kérjük, próbálja később.' },
      { status: 429 }
    );
  }

  const normalizedEmail = (data.email ?? '').trim();

  const mailResult = await sendQuoteNotification({
    name: data.name,
    email: normalizedEmail,
    phone: data.phone,
    city: data.city,
    jobType: data.jobType,
    propertyType: data.propertyType,
    preferredTime: data.preferredTime,
    description: data.description,
    attachments: data.attachments,
  });

  if (!mailResult.ok) {
    if (mailResult.reason === 'not_configured') {
      return NextResponse.json(
        {
          error:
            'Az e-mailes továbbítás jelenleg nincs konfigurálva a szerveren. Kérjük, vegye fel velünk a kapcsolatot telefonon.',
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: 'Az ajánlatkérés elküldése nem sikerült. Kérjük, próbálja újra vagy telefonáljon.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
