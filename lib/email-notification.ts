interface QuoteRequestData {
  name: string;
  email?: string;
  phone: string;
  city: string;
  jobType: string;
  propertyType?: string;
  preferredTime?: string;
  description: string;
  attachmentCount: number;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHtml(data: QuoteRequestData): string {
  const rows: Array<[string, string]> = [
    ['Név', escapeHtml(data.name)],
    ['Telefonszám', escapeHtml(data.phone)],
    ['E-mail', escapeHtml(data.email || 'Nem adott meg e-mail címet')],
    ['Település', escapeHtml(data.city)],
    ['Munka típusa', escapeHtml(data.jobType)],
    ['Ingatlan típusa', escapeHtml(data.propertyType || '—')],
    ['Tervezett időpont', escapeHtml(data.preferredTime || '—')],
    ['Csatolmányok', String(data.attachmentCount)],
  ];

  return `
    <h2 style="font-family:Arial,sans-serif;">Új ajánlatkérés</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="font-weight:bold;color:#555;">${label}</td><td>${value}</td></tr>`
        )
        .join('')}
    </table>
    <h3 style="font-family:Arial,sans-serif;">A munka leírása</h3>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;">${escapeHtml(
      data.description
    )}</p>
  `;
}

export async function sendQuoteNotification(data: QuoteRequestData): Promise<boolean> {
  const toEmail = process.env.QUOTE_NOTIFICATION_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.QUOTE_FROM_EMAIL ?? 'onboarding@resend.dev';

  if (!toEmail || !emailRegex.test(toEmail) || !apiKey) return false;

  try {
    const replyTo = data.email && emailRegex.test(data.email) ? data.email : undefined;
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `Új ajánlatkérés – ${data.jobType} – ${data.city}`,
        html: buildHtml(data),
        reply_to: replyTo,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
