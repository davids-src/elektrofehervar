import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

const UPLOAD_WINDOW_MS = 60 * 60 * 1000;
const MAX_UPLOADS_PER_IP = 20;
const uploadHits = new Map<string, number[]>();

function isUploadRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - UPLOAD_WINDOW_MS;
  const recent = (uploadHits.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= MAX_UPLOADS_PER_IP) {
    uploadHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  uploadHits.set(ip, recent);
  // Keep map bounded in long-lived server instances
  if (uploadHits.size > 1000) {
    for (const [key, timestamps] of Array.from(uploadHits.entries())) {
      if (timestamps.every((ts) => ts <= cutoff)) {
        uploadHits.delete(key);
      }
    }
  }
  return false;
}

// Magic-byte signatures to confirm the declared MIME type is genuine.
function detectSignature(bytes: Uint8Array): string | null {
  const startsWith = (sig: number[], offset = 0) =>
    bytes.length >= offset + sig.length && sig.every((b, i) => bytes[offset + i] === b);

  if (startsWith([0xff, 0xd8, 0xff])) return 'image/jpeg';
  if (startsWith([0x89, 0x50, 0x4e, 0x47])) return 'image/png';
  if (startsWith([0x52, 0x49, 0x46, 0x46], 0) && startsWith([0x57, 0x45, 0x42, 0x50], 8)) {
    return 'image/webp';
  }
  if (startsWith([0x25, 0x50, 0x44, 0x46])) return 'application/pdf';
  return null;
}

export async function POST(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (ip !== 'unknown' && isUploadRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Túl sok fájlfeltöltés rövid időn belül. Kérjük, próbálja később.' },
      { status: 429 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Érvénytelen kérés.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Nem található fájl.' }, { status: 400 });
  }

  const MAX_SIZE = 5 * 1024 * 1024;
  if (file.size <= 0 || file.size > MAX_SIZE) {
    return NextResponse.json(
      { error: 'A fájl mérete nem megfelelő (max. 5 MB).' },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME.has(file.type)) {
    return NextResponse.json(
      { error: 'Nem támogatott fájltípus. JPG, PNG, WebP vagy PDF tölthető fel.' },
      { status: 400 }
    );
  }

  const buffer = new Uint8Array(await file.arrayBuffer());
  const signatureType = detectSignature(buffer);
  if (signatureType !== file.type) {
    return NextResponse.json(
      { error: 'A fájl tartalma nem felel meg a deklarált típusnak.' },
      { status: 400 }
    );
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._ -]/g, '_').slice(0, 200) || 'fajl';

  return NextResponse.json({
    ok: true,
    attachment: {
      fileName: safeName,
      fileType: file.type,
      fileSize: file.size,
      // base64 payload, stored with the quote request server-side
      data: `data:${file.type};base64,${Buffer.from(buffer).toString('base64')}`,
    },
  });
}
