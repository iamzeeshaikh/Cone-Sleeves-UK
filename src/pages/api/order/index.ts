import type { APIRoute } from 'astro';
import { randomBytes } from 'node:crypto';
import nodemailer from 'nodemailer';
import { CONTACT, SITE } from '~/config/site';
import {
  UNIT_PRICE, normalizeQty, lineTotal, money, SHIP_COUNTRIES, PAYMENT_METHODS, catalogEntry,
} from '~/config/order';

/**
 * Orders from /checkout/. Every line is re-priced here from src/config/order.ts
 * and the catalogue, so a tampered browser can never change what an order
 * costs. The office gets the order (subject leads with the payment method);
 * the buyer gets a confirmation copy. Spam signals only LABEL the email
 * ("[Possible spam]"), they never refuse an order: no lead is ever dropped.
 * Google's Storebot test orders are labelled the same way and go through like
 * any other order. Recipients are SMTP_TO, the same inboxes as /api/quote/.
 */
export const prerender = false;

const MAX_UPLOAD_MB = Number(import.meta.env.MAX_UPLOAD_MB || 10);
const MAX_BYTES = MAX_UPLOAD_MB * 1024 * 1024;
const MAX_LINES = 30;
const ALLOWED_EXTENSIONS = new Set(['pdf', 'ai', 'eps', 'svg', 'png', 'jpg', 'jpeg', 'zip']);

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const clean = (value: unknown, max = 500) =>
  (typeof value === 'string' ? value : '').replace(CONTROL_CHARS, ' ').trim().slice(0, max);
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();
const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function orderRef() {
  const now = new Date();
  const ymd = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}`;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let tail = '';
  for (const b of randomBytes(4)) tail += alphabet[b % alphabet.length];
  return `CSUK-${ymd}-${tail}`;
}

/** Soft per-instance rate limit, generous enough that a burst of Merchant Center test orders never trips it. */
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 40;
}

function respond(request: Request, body: { ok: boolean; error?: string; ref?: string; total?: number; payment?: string }, status: number): Response {
  const wantsJson =
    request.headers.get('x-requested-with') === 'fetch' ||
    (request.headers.get('accept') ?? '').includes('application/json');
  if (wantsJson) {
    return new Response(JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  // No-JavaScript fallback: land on the confirmation page, or back on the checkout with the message.
  const location = body.ok
    ? `/order-confirmed/?ref=${encodeURIComponent(body.ref ?? '')}&pay=${encodeURIComponent(body.payment ?? 'paypal')}`
    : `/checkout/?error=${encodeURIComponent(body.error ?? 'Please try again')}`;
  return new Response(null, { status: 303, headers: { location } });
}

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respond(request, { ok: false, error: 'We could not read the order. Please try again.' }, 400);
  }
  const fail = (error: string, status: number) => respond(request, { ok: false, error }, status);

  const v = {
    name: clean(form.get('name'), 120),
    company: clean(form.get('company'), 140),
    email: clean(form.get('email'), 160),
    phone: clean(form.get('phone'), 40),
    country: clean(form.get('country'), 2).toUpperCase() || 'GB',
    address1: clean(form.get('address1'), 200),
    address2: clean(form.get('address2'), 200),
    city: clean(form.get('city'), 100),
    region: clean(form.get('region'), 60),
    postal: clean(form.get('postal'), 20),
    payment: clean(form.get('payment'), 12),
    notes: clean(form.get('notes'), 3000),
    honeypot: clean(form.get('website'), 200),
    submittedAt: Number(clean(form.get('submitted_at'), 20)),
    sourceUrl: clean(form.get('source_url'), 300),
  };
  if (!v.name) return fail('Please add your name.', 422);
  if (!EMAIL_RE.test(v.email)) return fail('Please add a valid email address.', 422);
  if (!v.phone) return fail('Please add a phone number.', 422);
  if (!v.address1 || !v.city || !v.postal) return fail('Please fill in the delivery address.', 422);
  const country = SHIP_COUNTRIES.find((c) => c.code === v.country);
  if (!country) return fail('Online orders are delivered to UK addresses only. Send a quote request for anywhere else.', 422);
  const method = PAYMENT_METHODS.find((m) => m.id === v.payment) ?? PAYMENT_METHODS[0];

  // Never trust the browser's prices: rebuild every line from the catalogue.
  let raw: unknown = [];
  try { raw = JSON.parse(clean(form.get('items'), 8000) || '[]'); } catch { raw = []; }
  const lines = (Array.isArray(raw) ? raw : []).slice(0, MAX_LINES)
    .map((entry) => {
      const slug = clean((entry as { slug?: unknown })?.slug, 120);
      const qty = normalizeQty((entry as { qty?: unknown })?.qty);
      const product = catalogEntry(slug);
      return product && qty
        ? { slug, name: product.name, unit: product.unit, url: `${SITE.origin}/${slug}/`, qty, total: lineTotal(qty) }
        : null;
    })
    .filter((line): line is NonNullable<typeof line> => Boolean(line));
  if (!lines.length) return fail('Your order is empty. Choose a product first.', 422);
  const total = Math.round(lines.reduce((sum, l) => sum + l.total, 0) * 100) / 100;
  const items = lines.reduce((sum, l) => sum + l.qty, 0);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  if (limited(ip)) return fail(`Too many orders from this connection. Please call ${CONTACT.phoneDisplay}.`, 429);

  // Spam signals label the email; they never refuse the order.
  const ua = request.headers.get('user-agent') ?? '';
  const spam: string[] = [];
  if (v.honeypot) spam.push('hidden field filled');
  if (v.submittedAt && Date.now() - v.submittedAt < 1500) spam.push('submitted under 1.5 seconds after the page loaded');
  if ((v.notes.match(/https?:\/\//gi) ?? []).length > 3) spam.push('more than three links in the notes');
  if (/storebot-google/i.test(ua) || /@(?:[\w-]+\.)*joonix\.net$/i.test(v.email) || /@storebotmail\./i.test(v.email)) {
    spam.push('Google Merchant Center test order (Storebot)');
  }
  const spamLine = spam.length ? `Spam check: ${spam.join('; ')}` : '';

  // Attachment: one artwork file, type- and size-checked; a bad file is dropped and noted, never a refusal.
  const attachments: { filename: string; content: Buffer }[] = [];
  let fileNote = '';
  const file = form.get('artwork');
  if (file instanceof File && file.size > 0) {
    const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!ALLOWED_EXTENSIONS.has(extension)) fileNote = `Artwork file "${oneLine(file.name).slice(0, 120)}" was not attached: file type not accepted.`;
    else if (file.size > MAX_BYTES) fileNote = `Artwork file "${oneLine(file.name).slice(0, 120)}" was not attached: over ${MAX_UPLOAD_MB} MB.`;
    else attachments.push({ filename: `artwork-${Date.now()}.${extension}`, content: Buffer.from(await file.arrayBuffer()) });
  }

  const ref = orderRef();
  const address = [v.address1, v.address2, [v.city, v.region, v.postal].filter(Boolean).join(', '), country.name].filter(Boolean).join('\n');
  const payLine = `${method.name}: send the invoice after the customer approves the proof`;
  const itemText = lines.map((l) => `- ${l.name}: ${l.qty.toLocaleString('en-GB')} ${l.unit}s, ${money(l.total)}`).join('\n');
  const td = 'style="padding:7px 12px;border-bottom:1px solid #e6e3dc;font-family:Arial,sans-serif;font-size:14px"';
  const itemHtml = `<table style="border-collapse:collapse;max-width:760px">${lines
    .map((l) => `<tr><td ${td}><a href="${l.url}">${esc(l.name)}</a></td><td ${td}>${l.qty.toLocaleString('en-GB')} ${esc(l.unit)}s</td><td ${td} align="right">${money(l.total)}</td></tr>`)
    .join('')}<tr><td ${td}>Carriage</td><td ${td}></td><td ${td} align="right">Confirmed on the invoice</td></tr><tr><th align="left" ${td}>Total (excl. VAT and carriage)</th><td ${td}></td><th ${td} align="right">${money(total)}</th></tr></table>`;

  const officeText = [
    `PAYMENT: ${payLine}`, spamLine, `Order ${ref}`, '', itemText,
    `Total: ${money(total)} (excl. VAT and carriage) for ${items.toLocaleString('en-GB')} items at ${money(UNIT_PRICE)} per unit`, '',
    `Name: ${v.name}`, v.company ? `Business: ${v.company}` : '', `Email: ${v.email}`, `Phone: ${v.phone}`, '', 'Deliver to:', address, '',
    v.notes ? `Notes: ${v.notes}` : '', fileNote, attachments.length ? `Attached: ${attachments.map((a) => a.filename).join(', ')}` : 'No artwork attached.',
    v.sourceUrl ? `Submitted from: ${v.sourceUrl}` : '', `Received: ${new Date().toISOString().replace('T', ' ').slice(0, 19)} UTC`, 'Site: conesleeves.co.uk',
  ].filter((x) => x !== '').join('\n');
  const officeHtml = `<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2a24;line-height:1.5">
<p style="font-size:16px;background:#fff4cc;padding:10px 12px;margin:0 0 10px"><b>PAYMENT:</b> ${esc(payLine)}</p>
${spamLine ? `<p style="background:#fde3d8;padding:8px 12px;margin:0 0 10px">${esc(spamLine)}</p>` : ''}
<h2 style="margin:0 0 10px;font-size:19px">Order ${ref}</h2>${itemHtml}
<p>${esc(v.name)}${v.company ? `<br>${esc(v.company)}` : ''}<br><a href="mailto:${esc(v.email)}">${esc(v.email)}</a><br>${esc(v.phone)}</p>
<p><b>Deliver to</b><br>${esc(address).replace(/\n/g, '<br>')}</p>
${v.notes ? `<p><b>Notes</b><br>${esc(v.notes).replace(/\n/g, '<br>')}</p>` : ''}
${fileNote ? `<p style="color:#8a1c1c">${esc(fileNote)}</p>` : ''}
<p style="color:#666;font-size:13px">${attachments.length ? `Attached: ${esc(attachments.map((a) => a.filename).join(', '))}` : 'No artwork attached.'}${v.sourceUrl ? ` · Submitted from ${esc(v.sourceUrl)}` : ''} · conesleeves.co.uk</p></div>`;

  const steps = [
    'We check your artwork and issue a digital proof on the die line. If a file or a measurement is missing we ask for it first.',
    'You approve the proof or ask for changes. Nothing prints before you approve. The lead time and carriage for your job are confirmed with it.',
    method.detail,
    'Finished goods are dispatched on national carriers to your UK address.',
  ];
  const buyerText = [
    `Hi ${v.name},`, '', `Thank you for your order ${ref} with Cone Sleeves UK.`, '', itemText, 'Carriage: confirmed on your invoice',
    `Total: ${money(total)} (excl. VAT and carriage)`, `Payment: ${method.name}`, '', 'What happens next:', ...steps.map((s, i) => `${i + 1}. ${s}`), '',
    'Deliver to:', address, '', `Questions? Call ${CONTACT.phoneDisplay} or reply to this email and quote your order number.`, 'Cone Sleeves UK', SITE.origin,
  ].join('\n');
  const buyerHtml = `<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2a24;font-size:15px;line-height:1.5">
<p>Hi ${esc(v.name)},</p><p>Thank you for your order <b>${ref}</b> with Cone Sleeves UK.</p>${itemHtml}<p><b>Payment:</b> ${esc(method.name)}</p>
<p><b>What happens next</b></p><ol>${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<p><b>Deliver to</b><br>${esc(address).replace(/\n/g, '<br>')}</p>
<p>Questions? Call ${esc(CONTACT.phoneDisplay)} or reply to this email and quote your order number.</p><p>Cone Sleeves UK<br>${SITE.origin}</p></div>`;

  // ORDER_DRY_RUN=1 (local QA only, never set on Vercel) skips the SMTP send and still returns a real order number.
  if (process.env.ORDER_DRY_RUN === '1') {
    console.log('[order] dry run', ref, money(total), method.id, country.code, spamLine || 'clean');
    return respond(request, { ok: true, ref, total, payment: method.id }, 200);
  }

  const to = import.meta.env.SMTP_TO || CONTACT.email;
  const fromName = import.meta.env.SMTP_FROM_NAME || 'Cone Sleeves UK';
  const fromEmail = import.meta.env.SMTP_FROM_EMAIL || CONTACT.email;
  const host = import.meta.env.SMTP_HOST;
  const port = Number(import.meta.env.SMTP_PORT || 587);
  const user = import.meta.env.SMTP_USER;
  const pass = import.meta.env.SMTP_PASS;
  if (!host || !user || !pass) {
    console.error('[order] SMTP not configured; order lost unless logged:', ref, officeText);
    return fail(`Our order form is not able to send right now. Please email ${CONTACT.email} or call ${CONTACT.phoneDisplay} and we will take the order by hand.`, 503);
  }
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: String(import.meta.env.SMTP_SECURE ?? '').toLowerCase() === 'true' || port === 465,
    auth: { user, pass },
  });
  const from = `"${oneLine(fromName).replace(/"/g, '')}" <${oneLine(fromEmail)}>`;

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: `"${oneLine(v.name).replace(/"/g, '')}" <${oneLine(v.email)}>`,
      subject: oneLine(`${spam.length ? '[Possible spam] ' : ''}New order ${ref}: ${money(total)}, ${method.name} | conesleeves.co.uk`),
      text: officeText,
      html: officeHtml,
      attachments,
    });
  } catch (error) {
    console.error('[order] office send failed', ref, error);
    return fail(`We could not send your order just now. Please try again, or call ${CONTACT.phoneDisplay}.`, 502);
  }
  // The buyer's copy is a courtesy; if it fails the order still stands.
  try {
    await transporter.sendMail({ from, to: v.email, replyTo: CONTACT.email, subject: `Your order ${ref} with Cone Sleeves UK`, text: buyerText, html: buyerHtml });
  } catch (error) {
    console.error('[order] buyer copy failed', ref, error);
  }
  console.log('[order] accepted', ref, money(total), `${items} items`, method.id, spamLine || 'clean');
  return respond(request, { ok: true, ref, total, payment: method.id }, 200);
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, error: 'This endpoint accepts POST submissions from the checkout.' }), {
    status: 405,
    headers: { allow: 'POST', 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
