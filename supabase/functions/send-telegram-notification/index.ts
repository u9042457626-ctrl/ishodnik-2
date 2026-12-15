const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

type NotificationPayload = {
  name: string;
  phone: string;
  contactMethod: 'max' | 'telegram' | 'whatsapp' | 'call';
  comment: string;
};

const contactMethodLabels: Record<NotificationPayload['contactMethod'], string> = {
  max: 'MAX',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
  call: 'Звонок',
};

const LEAD_SOURCE = '6 Психолог при тревоге лендинг';
const LEAD_PAGE_URL = 'https://prostranstvo-trevoga.bolt.host';

const MONTH_NAMES = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

function jsonResponse(body: Record<string, string>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function isNotificationPayload(value: unknown): value is NotificationPayload {
  if (!value || typeof value !== 'object') return false;
  const payload = value as Record<string, unknown>;
  const contactMethod = payload.contactMethod;
  return (
    typeof payload.name === 'string' && payload.name.trim().length >= 2 && payload.name.trim().length <= 120 &&
    typeof payload.phone === 'string' && payload.phone.trim().length >= 5 && payload.phone.trim().length <= 40 &&
    typeof contactMethod === 'string' && contactMethod in contactMethodLabels &&
    typeof payload.comment === 'string' && payload.comment.length <= 2000
  );
}

function formatMoscowDateTime(date: Date): string {
  const moscowTime = new Date(date.getTime() + 3 * 60 * 60 * 1000);
  const hours = String(moscowTime.getUTCHours()).padStart(2, '0');
  const minutes = String(moscowTime.getUTCMinutes()).padStart(2, '0');
  return `${moscowTime.getUTCDate()} ${MONTH_NAMES[moscowTime.getUTCMonth()]} ${moscowTime.getUTCFullYear()} г. в ${hours}:${minutes}`;
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 200, headers: corsHeaders });
  if (request.method !== 'POST') return jsonResponse({ error: 'Method not allowed' }, 405);

  try {
    const payload: unknown = await request.json();
    if (!isNotificationPayload(payload)) return jsonResponse({ error: 'Invalid request' }, 400);

    const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
    const chatId = Deno.env.get('TELEGRAM_CHAT_ID');
    if (!botToken || !chatId) return jsonResponse({ error: 'Telegram is not configured' }, 500);

    const message = [
      '🔔 Новая заявка',
      `📍 Источник: ${LEAD_SOURCE}`,
      `👤 Имя: ${payload.name.trim()}`,
      `📱 Телефон: ${payload.phone.trim()}`,
      `💬 Способ связи: ${contactMethodLabels[payload.contactMethod]}`,
      `📝 Комментарий: ${payload.comment.trim() || '—'}`,
      `📅 Дата и время: ${formatMoscowDateTime(new Date())}`,
      `🔗 Страница: ${LEAD_PAGE_URL}`,
    ].join('\n');

    const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });

    if (!telegramResponse.ok) {
      return jsonResponse({ error: 'Telegram notification failed' }, 502);
    }
    return jsonResponse({ status: 'sent' });
  } catch {
    return jsonResponse({ error: 'Unable to process request' }, 500);
  }
});
