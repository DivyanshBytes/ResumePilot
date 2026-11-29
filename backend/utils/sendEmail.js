// Sends email through Brevo's HTTPS API. Render's free tier blocks SMTP ports,
// but HTTPS (port 443) always works.
const sendEmail = async ({ to, subject, html }) => {
  const { BREVO_API_KEY, MAIL_FROM_EMAIL, MAIL_FROM_NAME } = process.env;

  if (!BREVO_API_KEY || !MAIL_FROM_EMAIL) {
    if (process.env.NODE_ENV === 'development') {
      console.log('(email skipped: Brevo is not configured, use the OTP printed above)');
      return;
    }
    throw new Error('Email is not configured (BREVO_API_KEY, MAIL_FROM_EMAIL)');
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: MAIL_FROM_NAME || 'ResumePilot', email: MAIL_FROM_EMAIL },
      to: [{ email: to }],
      subject,
      htmlContent: html,
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Brevo ${res.status}: ${text.slice(0, 200)}`);
  }
};

module.exports = sendEmail;