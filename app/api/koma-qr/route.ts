import {
  createSignedCheckoutFields,
  parseCheckoutPage,
  extractCheckoutError,
  requireString,
  parseAmount,
  parseCurrency,
  getRouteError,
  RouteError,
} from 'koma-khqr/server';

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

export async function POST(req: Request) {
  try {
    const apiBaseUrl = process.env.KOMA_API_URL   ?? 'https://koma.khqr.site';
    const merchantId = process.env.KOMA_MERCHANT_ID ?? 'ing_muyleang@bkrt';
    const secretKey  = process.env.KOMA_SECRET_KEY  ?? '2kch7t6mqsv4abnhzkvw2zwlhgoz6yzv';

    const payload = await req.json() as Record<string, unknown>;
    const amount     = parseAmount(requireString(payload.amount, 'amount'));
    const currency   = parseCurrency(requireString(payload.currency, 'currency'));
    const productId  = requireString(payload.productId, 'productId');

    const base = process.env.NEXT_PUBLIC_APP_URL ?? new URL(req.url).origin;

    const signed = createSignedCheckoutFields({
      apiBaseUrl,
      merchantId,
      secretKey,
      fields: {
        amount,
        currency,
        returnURL:          `${base}/payment/cancelled?productId=${productId}`,
        continueSuccessURL: `${base}/payment/success?productId=${productId}`,
      },
    });

    const form = new FormData();
    form.append('amount',    signed.amount);
    form.append('merchantId', signed.merchantId);
    form.append('hash',      signed.hash);
    form.append('tranID',    signed.tranID);
    form.append('currency',  signed.currency);
    if (signed.returnURL)          form.append('returnURL',          signed.returnURL);
    if (signed.continueSuccessURL) form.append('continueSuccessURL', signed.continueSuccessURL);

    const res  = await fetch(`${apiBaseUrl}/api/payment/checkout`, { method: 'POST', body: form, cache: 'no-store' });
    const html = await res.text();

    if (!res.ok) {
      const msg = extractCheckoutError(html);
      throw new RouteError(msg ? `Koma checkout failed: ${msg}` : 'Koma checkout failed', res.status);
    }

    const parsed = parseCheckoutPage(html);
    if (!parsed) throw new RouteError('Could not parse Koma checkout response', 502);

    return json({ ...parsed, tranID: signed.tranID });
  } catch (error) {
    const { message, status } = getRouteError(error, 'Unable to create KHQR checkout');
    const cause = error instanceof Error && 'cause' in error && error.cause instanceof Error
      ? error.cause.message
      : undefined;
    return json({ error: message, ...(cause ? { cause } : {}) }, status);
  }
}
