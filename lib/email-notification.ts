import nodemailer from 'nodemailer';

export interface EmailAttachmentInput {
  fileName: string;
  fileType: string;
  fileSize: number;
  data: string;
}

export interface QuoteRequestData {
  name: string;
  email?: string;
  phone: string;
  city: string;
  jobType: string;
  propertyType?: string;
  preferredTime?: string;
  description: string;
  attachments?: EmailAttachmentInput[];
}

export type SendEmailResult =
  | { ok: true }
  | { ok: false; reason: 'not_configured' | 'send_failed' };

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHtml(data: QuoteRequestData): string {
  const attachmentCount = data.attachments?.length ?? 0;
  const rows: Array<[string, string]> = [
    ['Név', escapeHtml(data.name)],
    ['Telefonszám', escapeHtml(data.phone)],
    ['E-mail', escapeHtml(data.email || 'Nem adott meg e-mail címet')],
    ['Település', escapeHtml(data.city)],
    ['Munka típusa', escapeHtml(data.jobType)],
    ['Ingatlan típusa', escapeHtml(data.propertyType || '—')],
    ['Tervezett időpont', escapeHtml(data.preferredTime || '—')],
    ['Csatolmányok száma', String(attachmentCount)],
  ];

  return `
    <h2 style="font-family:Arial,sans-serif;color:#0B1424;">Új ajánlatkérés – Elektro Fehérvár</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="font-weight:bold;color:#555;vertical-align:top;">${label}</td><td>${value}</td></tr>`
        )
        .join('')}
    </table>
    <h3 style="font-family:Arial,sans-serif;color:#0B1424;">A munka leírása</h3>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;">${escapeHtml(
      data.description
    )}</p>
  `;
}

function buildText(data: QuoteRequestData): string {
  const attachmentCount = data.attachments?.length ?? 0;
  return [
    'Új ajánlatkérés – Elektro Fehérvár',
    `Név: ${data.name}`,
    `Telefonszám: ${data.phone}`,
    `E-mail: ${data.email || 'Nem adott meg e-mail címet'}`,
    `Település: ${data.city}`,
    `Munka típusa: ${data.jobType}`,
    `Ingatlan típusa: ${data.propertyType || '—'}`,
    `Tervezett időpont: ${data.preferredTime || '—'}`,
    `Csatolmányok száma: ${attachmentCount}`,
    '',
    'A munka leírása:',
    data.description,
  ].join('\n');
}

function parseDataUrlAttachment(item: EmailAttachmentInput) {
  const commaIdx = item.data.indexOf(',');
  if (commaIdx === -1) return null;
  const base64Part = item.data.slice(commaIdx + 1);
  return {
    filename: item.fileName,
    content: Buffer.from(base64Part, 'base64'),
    contentType: item.fileType,
  };
}

export async function sendQuoteNotification(data: QuoteRequestData): Promise<SendEmailResult> {
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim() || '587';
  const port = Number.parseInt(portRaw, 10) || 587;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const toEmail = process.env.QUOTE_NOTIFICATION_EMAIL?.trim() || 'fehervar@sirotech.hu';
  const fromEmail = process.env.SMTP_FROM?.trim() || user;

  if (!host || !user || !pass || !toEmail || !emailRegex.test(toEmail) || !fromEmail) {
    return { ok: false, reason: 'not_configured' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const attachments = (data.attachments ?? [])
      .map(parseDataUrlAttachment)
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const replyTo = data.email && emailRegex.test(data.email) ? data.email : undefined;

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo,
      subject: `Új ajánlatkérés – ${data.jobType} – ${data.city}`,
      text: buildText(data),
      html: buildHtml(data),
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    return { ok: true };
  } catch (error) {
    console.error('nodemailer send failed', error);
    return { ok: false, reason: 'send_failed' };
  }
}
