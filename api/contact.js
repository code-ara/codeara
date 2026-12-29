// Contact form endpoint for code-ara.ir.
// Sends each submitted message to the site owner by email through Resend.
// The destination address is read here on the server and is never sent
// to the browser. Set RESEND_API_KEY (and optionally CONTACT_FROM) in
// the Vercel project environment. Deployed by Vercel as /api/contact.

const TO = process.env.CONTACT_EMAIL || 'mosibaba1218@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Code-Ara <onboarding@resend.dev>';
const KEY = process.env.RESEND_API_KEY || '';

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map();

function clientIp(req) {
  const fwd = req.headers && (req.headers['x-forwarded-for'] || req.headers['x-real-ip']);
  const raw = Array.isArray(fwd) ? fwd[0] : String(fwd || '');
  return raw.split(',')[0].trim().slice(0, 64) || 'unknown';
}

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= LIMIT) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 4000) {
    for (const [k, v] of hits) {
      if (!v.length || now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
    }
  }
  return false;
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (e) { return null; }
  }
  return null;
}

function line(v, max) {
  return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';
}

function block(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  const body = readBody(req);
  if (!body) {
    return res.status(400).json({ ok: false, error: 'bad_request', message: 'درخواست معتبر نیست.' });
  }
  if (line(body.website, 200)) {
    // Honeypot field that real visitors never fill.
    return res.status(200).json({ ok: true });
  }

  const name = line(body.name, 120);
  const contact = line(body.contact, 200);
  const subject = line(body.subject, 200);
  const message = block(body.message, 4000);

  if (name.length < 2 || contact.length < 5 || message.length < 5) {
    return res.status(400).json({ ok: false, error: 'bad_request', message: 'لطفاً نام، راه ارتباطی و متن پیام را کامل بنویسید.' });
  }
  if (!KEY) {
    return res.status(503).json({ ok: false, error: 'not_configured', message: 'ارسال ایمیل هنوز فعال نشده است. لطفاً در واتساپ پیام بدهید.' });
  }
  if (limited(clientIp(req))) {
    return res.status(429).json({ ok: false, error: 'rate_limited', message: 'تعداد پیام‌ها زیاد بود. چند دقیقه‌ی دیگر دوباره تلاش کنید.' });
  }

  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : '';
  const text = [
    'پیام جدید از فرم تماس کدآرا',
    '',
    'نام: ' + name,
    'راه ارتباطی: ' + contact,
    'موضوع: ' + (subject || '—'),
    '',
    'متن پیام:',
    message
  ].join('\n');

  const payload = {
    from: FROM,
    to: [TO],
    subject: 'پیام جدید فرم تماس کدآرا' + (subject ? ' — ' + subject : ''),
    text
  };
  if (email) payload.reply_to = email;

  let sent = false;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(15000),
      headers: { Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    sent = r.ok;
  } catch (e) {
    sent = false;
  }

  if (!sent) {
    return res.status(502).json({ ok: false, error: 'send_failed', message: 'ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید یا در واتساپ پیام بدهید.' });
  }
  return res.status(200).json({ ok: true });
};
