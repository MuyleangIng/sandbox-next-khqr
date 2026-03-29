import { requireString, getRouteError } from 'koma-khqr/server';

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

export async function POST(req: Request) {
  try {
    const apiBaseUrl = process.env.KOMA_API_URL ?? 'https://koma.khqr.site';
    const payload    = await req.json() as Record<string, unknown>;
    const md5        = requireString(payload.md5,       'md5');
    const pollToken  = requireString(payload.pollToken, 'pollToken');

    const res  = await fetch(`${apiBaseUrl}/api/payment/status`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ md5, pollToken }),
      cache:   'no-store',
    });

    const body        = await res.text();
    const contentType = res.headers.get('content-type') ?? 'application/json';

    return new Response(body, {
      status:  res.status,
      headers: { 'content-type': contentType, 'cache-control': 'no-store' },
    });
  } catch (error) {
    const { message, status } = getRouteError(error, 'Unable to check payment status');
    return json({ error: message }, status);
  }
}
