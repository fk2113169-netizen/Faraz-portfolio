// Receives the "Say hi" form and passes it to my inbox through Resend.
// Needs RESEND_API_KEY in the Vercel project settings.
const TO = 'farazahm54@gmail.com';
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = clean(body.name, 120).replace(/[\r\n]+/g, ' ');
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  const time = clean(body.time, 60) || new Date().toISOString();

  if (!name || !email || !message) return res.status(400).json({ success: false, error: 'Missing required fields' });
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return res.status(400).json({ success: false, error: 'Please check the email address' });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('RESEND_API_KEY is missing');
    return res.status(500).json({ success: false, error: 'Email is not set up' });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'onboarding@resend.dev',
        to: TO,
        reply_to: email,
        subject: `New Portfolio Message from ${name}`,
        text: `From: ${name} <${email}>\nTime: ${time}\n\n${message}\n`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw new Error(`Resend answered ${r.status}: ${await r.text()}`);
    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('Message not sent:', e);
    return res.status(502).json({ success: false, error: 'The message could not be sent' });
  }
}
