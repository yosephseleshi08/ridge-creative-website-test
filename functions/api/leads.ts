interface Env {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface LeadPayload {
  website?: unknown;
  contact?: unknown;
  sourceRoute?: unknown;
  checkScore?: unknown;
  scoreBand?: unknown;
  failedQuestions?: unknown;
  company?: unknown; // honeypot spam trap
}

const MAX_BODY_BYTES = 10_000;
const TOKEN_PATTERN = /^[0-9]+:[A-Za-z0-9_-]+$/;
const CHAT_ID_PATTERN = /^-?[0-9]+$/;

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r/g, '').trim().slice(0, maxLen);
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  const botToken = env.TELEGRAM_BOT_TOKEN?.trim() ?? '';
  const chatId = env.TELEGRAM_CHAT_ID?.trim() ?? '';

  if (
    !botToken ||
    !chatId ||
    !TOKEN_PATTERN.test(botToken) ||
    !CHAT_ID_PATTERN.test(chatId)
  ) {
    return jsonResponse(
      { ok: false, configured: false, error: 'Notifications are not configured yet.' },
      503
    );
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (!Number.isFinite(declaredLength) || declaredLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Request body too large.' }, 413);
    }
  }

  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: 'Could not read request.' }, 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request body too large.' }, 413);
  }

  let data: LeadPayload;
  try {
    data = JSON.parse(rawBody) as LeadPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  if (!data || typeof data !== 'object') {
    return jsonResponse({ ok: false, error: 'Invalid submission.' }, 400);
  }

  // Silent honeypot check: bots filling hidden field get 200 without alerting Telegram
  if (cleanText(data.company, 200)) {
    return jsonResponse({ ok: true });
  }

  const website = cleanText(data.website, 300);
  const contact = cleanText(data.contact, 200);
  const sourceRoute = cleanText(data.sourceRoute, 80) || '/';
  const scoreBand = cleanText(data.scoreBand, 120);
  const failedQuestions = cleanText(data.failedQuestions, 600);

  if (!website || !contact) {
    return jsonResponse(
      { ok: false, error: 'Website and contact are required.' },
      400
    );
  }

  const lines = [
    'New Free Phone Review Request',
    '',
    `Restaurant: ${website}`,
    `Send picture to: ${contact}`,
    `Page: ${sourceRoute}`,
  ];

  if (
    typeof data.checkScore === 'number' &&
    Number.isInteger(data.checkScore) &&
    data.checkScore >= 0 &&
    data.checkScore <= 6
  ) {
    lines.push(`Self-check score: ${data.checkScore} of 6`);
  }

  if (scoreBand) {
    lines.push(`Result: ${scoreBand}`);
  }

  if (failedQuestions) {
    lines.push(`Marked no: ${failedQuestions}`);
  }

  lines.push(`Time (UTC): ${new Date().toISOString().replace('T', ' ').slice(0, 19)}`);

  // Plain-text message (no parse_mode) prevents any markup injection from user input
  const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

  try {
    const tgRes = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        disable_web_page_preview: true,
      }),
    });

    if (!tgRes.ok) {
      return jsonResponse(
        { ok: false, error: 'Could not deliver notification.' },
        502
      );
    }
  } catch {
    return jsonResponse(
      { ok: false, error: 'Could not deliver notification.' },
      502
    );
  }

  return jsonResponse({ ok: true });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
}
