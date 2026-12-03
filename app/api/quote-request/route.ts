import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase-server';
import { sendQuoteNotification } from '@/lib/email-notification';
import { quoteRequestSchema } from '@/lib/quote-schema';

export const dynamic = 'force-dynamic';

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

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json(
      { error: 'A szerver oldali mentés jelenleg nem elérhető. Kérjük, próbálja újra később.' },
      { status: 503 }
    );
  }

  const supabase = getSupabaseAdmin();

  // Spam protection: max 5 submissions per IP per rolling hour.
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  try {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error } = await supabase
      .from('quote_requests')
      .select('id', { count: 'exact', head: true })
      .eq('submitter_ip', ip)
      .gte('created_at', since);
    if (!error && (count ?? 0) >= 5) {
      return NextResponse.json(
        { error: 'Túl sok elküldött kérés rövid időn belül. Kérjük, próbálja később.' },
        { status: 429 }
      );
    }
  } catch {
    // Rate limiting is best-effort; never block a valid submission because of it.
  }

  const { attachments, ...core } = data;
  const normalizedEmail = (core.email ?? '').trim();

  try {
    const { data: inserted, error: insertError } = await supabase
      .from('quote_requests')
      .insert({
        name: core.name,
        email: normalizedEmail,
        phone: core.phone,
        city: core.city,
        job_type: core.jobType,
        property_type: core.propertyType || null,
        preferred_time: core.preferredTime || null,
        description: core.description,
        consent: core.consent,
        submitter_ip: ip,
      })
      .select('id')
      .single();
    if (insertError || !inserted) throw insertError ?? new Error('insert failed');

    if (attachments && attachments.length > 0) {
      const rows = attachments.map((a) => ({
        quote_request_id: inserted.id,
        file_name: a.fileName,
        file_type: a.fileType,
        file_size: a.fileSize,
        data: a.data,
      }));
      const { error: attachError } = await supabase
        .from('quote_request_attachments')
        .insert(rows);
      if (attachError) {
        // The request itself is saved; attachment failure must not lose the lead.
        console.error('attachment insert failed', attachError.message);
      }
    }
  } catch (error) {
    console.error('quote request save failed', error);
    return NextResponse.json(
      { error: 'Az ajánlatkérés elküldése nem sikerült. Kérjük, próbálja újra.' },
      { status: 500 }
    );
  }

  await sendQuoteNotification({
    name: core.name,
    email: normalizedEmail,
    phone: core.phone,
    city: core.city,
    jobType: core.jobType,
    propertyType: core.propertyType,
    preferredTime: core.preferredTime,
    description: core.description,
    attachmentCount: attachments?.length ?? 0,
  });

  return NextResponse.json({ ok: true });
}
