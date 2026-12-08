/// <reference types="@cloudflare/workers-types" />
import { resolveDynamicSeo } from '../src/data/seoMeta';

export interface WorkerEnv {
  ASSETS: Fetcher;
  CONTACT_WEBHOOK_URL?: string;
}

export interface ContactBriefPayload {
  scope?: unknown;
  timeline?: unknown;
  name?: unknown;
  contact?: unknown;
  note?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field — must stay empty for real users
}

const MAX_BODY_BYTES = 8 * 1024;

export const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};

export function applySecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(key)) {
      headers.set(key, value);
    }
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return applySecurityHeaders(
    new Response(JSON.stringify(body), {
      status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    }),
  );
}

async function readBoundedText(request: Request, maxBytes: number): Promise<string | null> {
  const declaredLen = request.headers.get('content-length');
  if (declaredLen !== null) {
    const parsed = Number(declaredLen);
    if (!Number.isNaN(parsed) && parsed > maxBytes) {
      return null;
    }
  }

  const body = request.body;
  if (!body) return '';

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(merged);
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function handleContactRequest(
  request: Request,
  env: Partial<WorkerEnv>,
  ctx?: Pick<ExecutionContext, 'waitUntil'>,
): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405);
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ ok: false, error: 'unsupported_media_type' }, 415);
  }

  const rawBody = await readBoundedText(request, MAX_BODY_BYTES);
  if (rawBody === null) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413);
  }

  let parsed: ContactBriefPayload;
  try {
    parsed = JSON.parse(rawBody) as ContactBriefPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  // Honeypot anti-spam trap: silently accept without logging or forwarding
  const honeypot = cleanString(parsed.website, 120);
  if (honeypot.length > 0) {
    return jsonResponse({
      ok: true,
      briefId: `brf_${crypto.randomUUID().slice(0, 8)}`,
      receivedAt: new Date().toISOString(),
    });
  }

  const scope = cleanString(parsed.scope, 100);
  const timeline = cleanString(parsed.timeline, 80);
  const name = cleanString(parsed.name, 80) || 'Portfolio Visitor';
  const contact = cleanString(parsed.contact, 120);
  const note = cleanString(parsed.note, 500);
  const message = cleanString(parsed.message, 2000);

  if (!scope || !timeline) {
    return jsonResponse({ ok: false, error: 'missing_required_fields' }, 400);
  }

  if (!contact && !note) {
    return jsonResponse({ ok: false, error: 'contact_or_note_required' }, 400);
  }

  const briefId = `brf_${crypto.randomUUID().slice(0, 12)}`;
  const receivedAt = new Date().toISOString();
  const cfMeta = (request as Request & { cf?: { country?: string; colo?: string } }).cf;

  console.log(
    JSON.stringify({
      level: 'info',
      event: 'project_brief_submitted',
      briefId,
      receivedAt,
      scope,
      timeline,
      name,
      contact,
      note,
      country: cfMeta?.country ?? 'unknown',
      colo: cfMeta?.colo ?? 'local',
    }),
  );

  if (env.CONTACT_WEBHOOK_URL && ctx) {
    const webhookUrl = env.CONTACT_WEBHOOK_URL;
    const summaryText = [
      `New Project Brief (${briefId})`,
      `Scope: ${scope} | Timeline: ${timeline}`,
      `From: ${name}${contact ? ` (${contact})` : ''}`,
      note ? `Note: ${note}` : message,
    ]
      .filter(Boolean)
      .join('\n');

    ctx.waitUntil(
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: summaryText,
          text: summaryText,
          briefId,
          scope,
          timeline,
          name,
          contact,
          note,
          receivedAt,
        }),
      })
        .then(async (res) => {
          if (!res.ok) {
            console.error(
              JSON.stringify({
                level: 'error',
                event: 'contact_webhook_failed',
                briefId,
                status: res.status,
              }),
            );
          }
          await res.body?.cancel();
        })
        .catch((err: unknown) => {
          console.error(
            JSON.stringify({
              level: 'error',
              event: 'contact_webhook_exception',
              briefId,
              message: err instanceof Error ? err.message : 'unknown_error',
            }),
          );
        }),
    );
  }

  return jsonResponse({
    ok: true,
    briefId,
    receivedAt,
  });
}

function rewriteHtmlMetadata(response: Response, requestUrl: URL): Response {
  const seo = resolveDynamicSeo(requestUrl.searchParams);
  const canonicalUrl = `${requestUrl.origin}/${seo.pathQuery ?? ''}`;
  const ogImageUrl = `${requestUrl.origin}/og-image.png`;

  const rewriter = new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(seo.title);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', canonicalUrl);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', canonicalUrl);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', seo.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute('content', ogImageUrl);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', seo.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute('content', ogImageUrl);
      },
    });

  return applySecurityHeaders(rewriter.transform(response));
}

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContactRequest(request, env, ctx);
    }

    if (url.pathname === '/api/health') {
      const cfMeta = (request as Request & { cf?: { country?: string; colo?: string } }).cf;
      return jsonResponse({
        ok: true,
        service: 'rija-portfolio',
        colo: cfMeta?.colo ?? 'edge',
        country: cfMeta?.country ?? 'unknown',
        timestamp: new Date().toISOString(),
      });
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get('content-type') ?? '';

    if (contentType.includes('text/html') && typeof HTMLRewriter !== 'undefined') {
      return rewriteHtmlMetadata(assetResponse, url);
    }

    return applySecurityHeaders(assetResponse);
  },
} satisfies ExportedHandler<WorkerEnv>;
