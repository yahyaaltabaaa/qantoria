/**
 * Qantoria edge worker.
 *
 *   POST   /api/inquiry                 public: validate, store, notify
 *   GET    /api/admin/inquiries         private (Bearer ADMIN_TOKEN): list + counts
 *   PATCH  /api/admin/inquiries/:id     private: change status / internal notes
 *   DELETE /api/admin/inquiries/:id     private: delete (privacy requests)
 *   GET    /api/admin/export            private: CSV download
 *   anything else                       static assets (see wrangler.jsonc, run_worker_first)
 *
 * Every inquiry is written to D1 first, so a lead is never lost even if e-mail is down.
 * Notifications are best effort and independent of each other:
 *   1. Cloudflare Email Service binding `EMAIL` (no API key; needs INQUIRY_TO_EMAIL + INQUIRY_FROM_EMAIL)
 *   2. Resend (RESEND_API_KEY) as an alternative / second attempt
 *   3. Telegram (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID)
 */

interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface D1Result<T = unknown> {
  results?: T[];
  success?: boolean;
}
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<D1Result>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}
interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<D1Result[]>;
}

interface SendEmailBinding {
  send(message: {
    to: string;
    from: string | { email: string; name: string };
    subject: string;
    text?: string;
    replyTo?: string;
  }): Promise<unknown>;
}

interface ExecutionContextLike {
  waitUntil(promise: Promise<unknown>): void;
}

export interface Env {
  ASSETS: AssetFetcher;
  DB?: D1Database;
  EMAIL?: SendEmailBinding;
  ADMIN_TOKEN?: string;
  TURNSTILE_SECRET_KEY?: string;
  TELEGRAM_ENABLED?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

interface CleanInquiry {
  lang: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  dates: string;
  travelers: string;
  item: string;
  cities: string;
  budget: string;
  notes: string;
  page: string;
}

interface InquiryRow {
  id: string;
  created_at: string;
  updated_at: string;
  status: string;
  lang: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  dates: string;
  travelers: string;
  item: string;
  cities: string;
  budget: string;
  notes: string;
  page: string;
  admin_notes: string;
  notified: number;
}

const MAX_BODY_CHARS = 20_000;
const LANGS = new Set(['en', 'ar', 'fr', 'de']);
const TYPES = new Set(['journey', 'package', 'service', 'transfer', 'visa', 'planner', 'general']);
const STATUSES = ['new', 'contacted', 'quoted', 'booked', 'lost'] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const REF_RE = /^QNT-\d{4}-[A-Z2-9]{4}$/;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    lang TEXT NOT NULL DEFAULT 'en',
    type TEXT NOT NULL DEFAULT 'general',
    name TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    dates TEXT NOT NULL DEFAULT '',
    travelers TEXT NOT NULL DEFAULT '',
    item TEXT NOT NULL DEFAULT '',
    cities TEXT NOT NULL DEFAULT '',
    budget TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    page TEXT NOT NULL DEFAULT '',
    admin_notes TEXT NOT NULL DEFAULT '',
    notified INTEGER NOT NULL DEFAULT 0
  )`,
  'CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries (created_at DESC)',
  'CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries (status, created_at DESC)',
];

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

function json(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...extraHeaders,
    },
  });
}

/** Trim, drop control characters, cap the length. Single-line fields also collapse whitespace. */
function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== 'string') return '';
  let out = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  out = multiline ? out.replace(/\r\n?/g, '\n') : out.replace(/\s+/g, ' ');
  return out.trim().slice(0, max);
}

function createReference(now = new Date()): string {
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const code = Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
  return `QNT-${now.getUTCFullYear()}-${code}`;
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

async function sha256(value: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
}

/** Constant-time comparison (hash both sides so lengths never leak). */
async function tokensMatch(supplied: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([sha256(supplied), sha256(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

function logError(tag: string, error: unknown): void {
  // Never log request bodies or secrets: only a short error code/message.
  const code = (error as { code?: string } | null)?.code;
  const message = error instanceof Error ? error.message.slice(0, 120) : String(error).slice(0, 120);
  console.error(tag, code ?? '', message);
}

/* ------------------------------------------------------------------ */
/* validation                                                          */
/* ------------------------------------------------------------------ */

function validate(raw: Record<string, unknown>): { ok: true; data: CleanInquiry } | { ok: false; error: string } {
  const lang = clean(raw.lang, 5);
  const type = clean(raw.type, 40);
  const data: CleanInquiry = {
    lang: LANGS.has(lang) ? lang : 'en',
    type: TYPES.has(type) ? type : 'general',
    name: clean(raw.name, 120),
    email: clean(raw.email, 160),
    phone: clean(raw.phone, 40),
    dates: clean(raw.dates, 120),
    travelers: clean(raw.travelers, 10),
    item: clean(raw.selectedPackageOrService, 200),
    cities: clean(raw.cities, 300),
    budget: clean(raw.budget, 120),
    notes: clean(raw.notes, 3000, true),
    page: clean(raw.page, 300),
  };

  if (!data.name) return { ok: false, error: 'missing_name' };
  if (data.email && !EMAIL_RE.test(data.email)) return { ok: false, error: 'invalid_email' };
  const phoneDigits = data.phone.replace(/\D/g, '');
  if (data.phone && (phoneDigits.length < 6 || phoneDigits.length > 16)) return { ok: false, error: 'invalid_phone' };
  if (!data.email && !data.phone) return { ok: false, error: 'missing_contact' };
  return { ok: true, data };
}

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
  try {
    const form = new FormData();
    form.append('secret', secret);
    form.append('response', token);
    if (ip) form.append('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
    });
    const out = (await res.json()) as { success?: boolean };
    return out.success === true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* storage                                                             */
/* ------------------------------------------------------------------ */

const schemaCache = new WeakMap<object, Promise<void>>();

function ensureSchema(db: D1Database): Promise<void> {
  let ready = schemaCache.get(db);
  if (!ready) {
    ready = db
      .batch(SCHEMA.map((sql) => db.prepare(sql)))
      .then(() => undefined)
      .catch((error: unknown) => {
        schemaCache.delete(db);
        throw error;
      });
    schemaCache.set(db, ready);
  }
  return ready;
}

async function storeInquiry(db: D1Database, d: CleanInquiry): Promise<string> {
  await ensureSchema(db);
  const now = new Date().toISOString();
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const reference = createReference();
    try {
      await db
        .prepare(
          `INSERT INTO inquiries
             (id, created_at, updated_at, status, lang, type, name, email, phone, dates, travelers, item, cities, budget, notes, page)
           VALUES (?, ?, ?, 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(reference, now, now, d.lang, d.type, d.name, d.email, d.phone, d.dates, d.travelers, d.item, d.cities, d.budget, d.notes, d.page)
        .run();
      return reference;
    } catch (error) {
      const duplicate = /UNIQUE|constraint/i.test(String(error));
      if (!duplicate || attempt === 3) throw error;
    }
  }
  throw new Error('reference_exhausted');
}

/* ------------------------------------------------------------------ */
/* notifications                                                       */
/* ------------------------------------------------------------------ */

function buildBrief(reference: string, d: CleanInquiry, origin: string): string {
  const na = '-';
  return [
    `New Qantoria inquiry ${reference}`,
    `Type: ${d.type}`,
    `Language: ${d.lang}`,
    `Name: ${d.name}`,
    `Email: ${d.email || na}`,
    `Phone / WhatsApp: ${d.phone || na}`,
    `Dates: ${d.dates || na}`,
    `Travelers: ${d.travelers || na}`,
    `Package / service: ${d.item || na}`,
    `Cities: ${d.cities || na}`,
    `Budget: ${d.budget || na}`,
    `Page: ${d.page || na}`,
    '',
    'Notes:',
    d.notes || na,
    '',
    `Dashboard: ${origin}/admin/`,
  ].join('\n');
}

async function sendTelegram(env: Env, text: string): Promise<boolean> {
  if (
    env.TELEGRAM_ENABLED !== 'true' ||
    !env.TELEGRAM_BOT_TOKEN ||
    !env.TELEGRAM_CHAT_ID
  ) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: text.slice(0, 3900),
        disable_web_page_preview: true,
      }),
    });
    return res.ok;
  } catch (error) {
    logError('telegram_failed', error);
    return false;
  }
}

async function sendEmail(env: Env, reference: string, d: CleanInquiry, text: string): Promise<boolean> {
  const to = env.INQUIRY_TO_EMAIL;
  const from = env.INQUIRY_FROM_EMAIL;
  if (!to || !from) return false;
  const subject = `[Qantoria ${reference}] ${d.item || d.type} - ${d.name}`.slice(0, 200);

  if (env.EMAIL) {
    try {
      await env.EMAIL.send({
        to,
        from: { email: from, name: 'Qantoria' },
        subject,
        text,
        ...(d.email ? { replyTo: d.email } : {}),
      });
      return true;
    } catch (error) {
      logError('email_binding_failed', error);
    }
  }

  if (env.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          authorization: `Bearer ${env.RESEND_API_KEY}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          from: `Qantoria <${from}>`,
          to: [to],
          ...(d.email ? { reply_to: d.email } : {}),
          subject,
          text,
        }),
      });
      return res.ok;
    } catch (error) {
      logError('resend_failed', error);
    }
  }
  return false;
}

/* ------------------------------------------------------------------ */
/* POST /api/inquiry                                                   */
/* ------------------------------------------------------------------ */

async function handleInquiry(request: Request, env: Env, ctx?: ExecutionContextLike): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method_not_allowed' }, 405, { allow: 'POST' });
  }
  if (!isSameOrigin(request)) return json({ ok: false, error: 'forbidden_origin' }, 403);

  const telegramConfigured = Boolean(
    env.TELEGRAM_ENABLED === 'true' && env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID,
  );
  const emailConfigured = Boolean(env.INQUIRY_TO_EMAIL && env.INQUIRY_FROM_EMAIL && (env.EMAIL || env.RESEND_API_KEY));
  if (!env.DB && !telegramConfigured && !emailConfigured) {
    return json({ ok: false, error: 'not_configured' }, 503);
  }

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return json({ ok: false, error: 'too_large' }, 413);
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('shape');
    raw = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots move on.
  if (typeof raw.company_website === 'string' && raw.company_website.trim() !== '') {
    return json({ ok: true, reference: createReference() });
  }

  const checked = validate(raw);
  if (!checked.ok) return json({ ok: false, error: checked.error }, 422);
  const data = checked.data;

  if (env.TURNSTILE_SECRET_KEY) {
    const token = typeof raw.turnstileToken === 'string' ? raw.turnstileToken : '';
    const passed = token
      ? await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP'))
      : false;
    if (!passed) return json({ ok: false, error: 'captcha_failed' }, 400);
  }

  // 1) Store first: the lead is safe from here on.
  let reference = '';
  let stored = false;
  if (env.DB) {
    try {
      reference = await storeInquiry(env.DB, data);
      stored = true;
    } catch (error) {
      logError('inquiry_store_failed', error);
    }
  }
  if (!reference) reference = createReference();

  // 2) Notify (best effort, channels are independent).
  const brief = buildBrief(reference, data, new URL(request.url).origin);
  const notify = async (): Promise<boolean> => {
    const [telegramOk, emailOk] = await Promise.all([
      sendTelegram(env, brief),
      sendEmail(env, reference, data, brief),
    ]);
    const delivered = telegramOk || emailOk;
    if (stored && env.DB) {
      try {
        await env.DB.prepare('UPDATE inquiries SET notified = ? WHERE id = ?').bind(delivered ? 1 : 0, reference).run();
      } catch (error) {
        logError('notified_flag_failed', error);
      }
    }
    return delivered;
  };

  if (stored) {
    if (ctx) ctx.waitUntil(notify());
    else await notify();
    return json({ ok: true, reference });
  }

  const delivered = await notify();
  if (!delivered) return json({ ok: false, error: 'delivery_failed' }, 502);
  return json({ ok: true, reference });
}

/* ------------------------------------------------------------------ */
/* /api/admin/*                                                        */
/* ------------------------------------------------------------------ */

function csvCell(value: unknown): string {
  let s = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // neutralise spreadsheet formulas
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const CSV_COLUMNS: (keyof InquiryRow)[] = [
  'id', 'created_at', 'status', 'name', 'email', 'phone', 'type', 'item', 'dates', 'travelers',
  'cities', 'budget', 'notes', 'admin_notes', 'page', 'lang', 'notified',
];

async function handleAdmin(request: Request, env: Env, url: URL): Promise<Response> {
  const noIndex = { 'x-robots-tag': 'noindex, nofollow' };
  if (!env.ADMIN_TOKEN || env.ADMIN_TOKEN.length < 24) {
    return json({ ok: false, error: 'admin_disabled' }, 503, noIndex);
  }
  if (!env.DB) return json({ ok: false, error: 'no_database' }, 503, noIndex);

  const header = request.headers.get('Authorization') ?? '';
  const supplied = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!supplied || !(await tokensMatch(supplied, env.ADMIN_TOKEN))) {
    return json({ ok: false, error: 'unauthorized' }, 401, { ...noIndex, 'www-authenticate': 'Bearer' });
  }

  const db = env.DB;
  await ensureSchema(db);
  const path = url.pathname.replace(/\/+$/, '');

  // GET /api/admin/inquiries
  if (path === '/api/admin/inquiries' && request.method === 'GET') {
    const status = url.searchParams.get('status') ?? '';
    const q = (url.searchParams.get('q') ?? '').trim().slice(0, 100);
    const before = url.searchParams.get('before') ?? '';
    const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit') ?? '50', 10) || 50, 1), 100);

    const where: string[] = [];
    const binds: unknown[] = [];
    if ((STATUSES as readonly string[]).includes(status)) {
      where.push('status = ?');
      binds.push(status);
    }
    if (q) {
      const like = `%${q.replace(/[\\%_]/g, (m) => `\\${m}`)}%`;
      where.push(
        `(name LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\' OR phone LIKE ? ESCAPE '\\' OR id LIKE ? ESCAPE '\\' OR item LIKE ? ESCAPE '\\')`,
      );
      binds.push(like, like, like, like, like);
    }
    if (before) {
      where.push('created_at < ?');
      binds.push(before.slice(0, 40));
    }

    const sql = `SELECT * FROM inquiries ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC LIMIT ?`;
    const rows = await db.prepare(sql).bind(...binds, limit + 1).all<InquiryRow>();
    const items = rows.results ?? [];
    const hasMore = items.length > limit;
    const counts = await db.prepare('SELECT status, COUNT(*) AS c FROM inquiries GROUP BY status').all<{ status: string; c: number }>();
    const countMap: Record<string, number> = {};
    for (const row of counts.results ?? []) countMap[row.status] = Number(row.c);

    return json({ ok: true, items: items.slice(0, limit), hasMore, counts: countMap }, 200, noIndex);
  }

  // GET /api/admin/export
  if (path === '/api/admin/export' && request.method === 'GET') {
    const rows = await db.prepare('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 5000').all<InquiryRow>();
    const lines = [CSV_COLUMNS.join(',')];
    for (const row of rows.results ?? []) lines.push(CSV_COLUMNS.map((col) => csvCell(row[col])).join(','));
    return new Response(`\uFEFF${lines.join('\r\n')}\r\n`, {
      status: 200,
      headers: {
        'content-type': 'text/csv; charset=utf-8',
        'content-disposition': `attachment; filename="qantoria-inquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
        ...noIndex,
      },
    });
  }

  // PATCH / DELETE /api/admin/inquiries/:id
  const match = /^\/api\/admin\/inquiries\/([^/]+)$/.exec(path);
  if (match) {
    const id = decodeURIComponent(match[1]);
    if (!REF_RE.test(id)) return json({ ok: false, error: 'bad_id' }, 400, noIndex);

    if (request.method === 'DELETE') {
      await db.prepare('DELETE FROM inquiries WHERE id = ?').bind(id).run();
      return json({ ok: true }, 200, noIndex);
    }

    if (request.method === 'PATCH') {
      let body: Record<string, unknown>;
      try {
        const parsed: unknown = JSON.parse(await request.text());
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('shape');
        body = parsed as Record<string, unknown>;
      } catch {
        return json({ ok: false, error: 'bad_request' }, 400, noIndex);
      }

      const sets: string[] = [];
      const binds: unknown[] = [];
      if (body.status !== undefined) {
        if (typeof body.status !== 'string' || !(STATUSES as readonly string[]).includes(body.status)) {
          return json({ ok: false, error: 'invalid_status' }, 422, noIndex);
        }
        sets.push('status = ?');
        binds.push(body.status);
      }
      if (body.admin_notes !== undefined) {
        sets.push('admin_notes = ?');
        binds.push(clean(body.admin_notes, 4000, true));
      }
      if (!sets.length) return json({ ok: false, error: 'nothing_to_update' }, 422, noIndex);

      sets.push('updated_at = ?');
      binds.push(new Date().toISOString());
      await db.prepare(`UPDATE inquiries SET ${sets.join(', ')} WHERE id = ?`).bind(...binds, id).run();
      const row = await db.prepare('SELECT * FROM inquiries WHERE id = ?').bind(id).first<InquiryRow>();
      if (!row) return json({ ok: false, error: 'not_found' }, 404, noIndex);
      return json({ ok: true, item: row }, 200, noIndex);
    }

    return json({ ok: false, error: 'method_not_allowed' }, 405, noIndex);
  }

  return json({ ok: false, error: 'not_found' }, 404, noIndex);
}

/* ------------------------------------------------------------------ */

export default {
  async fetch(request: Request, env: Env, ctx?: ExecutionContextLike): Promise<Response> {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/inquiry') return await handleInquiry(request, env, ctx);
      if (url.pathname.startsWith('/api/admin/')) return await handleAdmin(request, env, url);
      if (url.pathname.startsWith('/api/')) return json({ ok: false, error: 'not_found' }, 404);
    } catch (error) {
      logError('worker_unhandled', error);
      return json({ ok: false, error: 'server_error' }, 500);
    }
    return env.ASSETS.fetch(request);
  },
};
