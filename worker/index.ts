export interface Env {
  DB: D1Database;
  RESEND_API_KEY: string;
  AUTH_KEY: string;
  ALLOWED_ORIGIN: string;
  NOTIFY_TO: string;
  RESEND_FROM: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const allowedOrigin = env.ALLOWED_ORIGIN || '*';

    const corsHeaders = {
      'Access-Control-Allow-Origin': allowedOrigin === '*' ? '*' : origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const auth = request.headers.get('Authorization');

    switch (url.pathname) {
      case '/api/notify':
        if (request.method !== 'POST') break;
        return handleNotify(request, env, corsHeaders);

      case '/api/subscribers':
        if (request.method !== 'GET') break;
        return handleGetSubscribers(env, auth, corsHeaders);

      case '/api/send-bulk':
        if (request.method !== 'POST') break;
        return handleSendBulk(env, auth, corsHeaders);
    }

    return new Response('Not Found', { status: 404, headers: corsHeaders });
  },
};

async function handleNotify(
  request: Request,
  env: Env,
  cors: Record<string, string>,
): Promise<Response> {
  try {
    const body = await request.json() as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: 'Invalid email address' }, 400, cors);
    }

    await env.DB.prepare(
      'INSERT OR IGNORE INTO subscribers (email) VALUES (?)',
    ).bind(email).run();

    return json({ ok: true }, 200, cors);
  } catch {
    return json({ ok: false, error: 'Internal error' }, 500, cors);
  }
}

async function handleGetSubscribers(
  env: Env,
  auth: string | null,
  cors: Record<string, string>,
): Promise<Response> {
  if (auth !== `Bearer ${env.AUTH_KEY}`) {
    return json({ ok: false, error: 'Unauthorized' }, 401, cors);
  }

  const { results } = await env.DB.prepare(
    'SELECT id, email, created_at FROM subscribers ORDER BY created_at DESC',
  ).all();

  return json({ ok: true, count: results.length, subscribers: results }, 200, cors);
}

async function handleSendBulk(
  env: Env,
  auth: string | null,
  cors: Record<string, string>,
): Promise<Response> {
  if (auth !== `Bearer ${env.AUTH_KEY}`) {
    return json({ ok: false, error: 'Unauthorized' }, 401, cors);
  }

  const { results } = await env.DB.prepare(
    'SELECT id, email, created_at FROM subscribers',
  ).all<{ id: number; email: string; created_at: string }>();

  if (results.length === 0) {
    return json({ ok: true, sent: 0, total: 0 }, 200, cors);
  }

  const from = env.RESEND_FROM || 'Conversell <support@notifications.conversell.tech>';
  const to = env.NOTIFY_TO || 'support@conversell.io';

  let sent = 0;
  let failed = 0;

  for (const row of results) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [row.email],
          subject: 'Conversell is live on WordPress.org!',
          html: `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#F8F7F6;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;background:#F8F7F6;padding:40px 16px;">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#FFFFFF;border-radius:24px;">
<tr><td style="padding:40px 32px 32px;">
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;">
<tr><td style="font-size:20px;font-weight:600;color:#2882E9;padding-bottom:24px;">
Conversell
</td></tr>
<tr><td style="font-size:22px;font-weight:600;color:#17181A;padding-bottom:12px;line-height:1.3;">
Conversell is live on WordPress.org!
</td></tr>
<tr><td style="font-size:16px;color:#17181A;line-height:1.6;padding-bottom:24px;">
Great news, Conversell has been reviewed and is now available on WordPress.org. You can install it directly from your WordPress dashboard or download it here.
</td></tr>
<tr><td style="padding-bottom:24px;">
<table role="presentation" cellpadding="0" cellspacing="0">
<tr>
<td style="background:#2882E9;border-radius:10px;padding:14px 28px;text-align:center;">
<a href="https://wordpress.org/plugins/conversell/" style="color:#FFFFFF;font-size:16px;font-weight:500;text-decoration:none;display:inline-block;line-height:1;">
Install on WordPress.org
</a>
</td>
</tr>
</table>
</td></tr>
<tr><td style="font-size:16px;color:#17181A;line-height:1.6;padding-bottom:24px;">
Once installed, connect your store and the AI chat widget will appear automatically.
</td></tr>
<tr><td style="font-size:15px;color:#888887;line-height:1.5;padding-bottom:4px;">
Thank you for your patience and support. We can't wait for you to try it.
</td></tr>
<tr><td style="font-size:15px;color:#888887;line-height:1.5;">
— The Conversell team
</td></tr>
</table>
</td></tr>
<tr><td style="padding:0 32px 32px;">
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;">
<tr><td style="font-size:12px;color:#888887;line-height:1.5;text-align:center;">
&copy; 2026 Conversell &bull; support@notifications.conversell.tech
</td></tr>
</table>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`,
        }),
      });

      if (res.ok) {
        sent++;
      } else {
        failed++;
      }
    } catch {
      failed++;
    }
  }

  return json({ ok: true, sent, failed, total: results.length }, 200, cors);
}

function json(data: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...cors,
      'Content-Type': 'application/json',
    },
  });
}
