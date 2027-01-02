/**
 * Standalone Vercel Function at /api/newsletter/. It lives outside src/app because the site is exported as static
 * files (see next.config.mjs). Use relative imports ending in .js here: the "@/" alias only works inside Next.js.
 */
import { isEmail } from "../src/lib/forms.js";
import { esc, resendConfigured, sendEmail } from "../src/lib/server/resend.js";
import { supabaseConfigured, supabaseInsert } from "../src/lib/server/supabase.js";

export async function POST(req: Request) {
  let body: { email?: string; website?: string };
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  if (body.website) return Response.json({ ok: true });
  if (!body.email || !isEmail(body.email)) return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });

  const email = body.email.trim().toLowerCase();
  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!supabaseConfigured && !webhook && !resendConfigured) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[newsletter] No storage configured. Sign-up logged only:", email);
      return Response.json({ ok: true, delivered: false });
    }
    return Response.json({ ok: false, error: "Newsletter sign-up opens soon. Please check back shortly." }, { status: 503 });
  }
  let delivered = false;
  // Duplicate emails are ignored, so re-subscribing never shows an error.
  if (supabaseConfigured) {
    try { await supabaseInsert("newsletter_subscribers", { email, source: "website-footer" }, { onConflict: "email" }); delivered = true; }
    catch (e) { console.error("[newsletter] saving to Supabase failed", e); }
  }
  if (webhook) {
    try {
      const r = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, source: "website-footer", subscribedAt: new Date().toISOString() }), signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
      delivered = true;
    } catch (e) { console.error("[newsletter] webhook failed", e); }
  }
  // If nothing stored the sign-up, email it to the team so it isn't lost.
  if (!delivered && resendConfigured) {
    try {
      const to = (process.env.NOTIFY_EMAIL || "va@tendaji-va.co.ke").split(",").map((v) => v.trim()).filter(Boolean);
      await sendEmail({ to, replyTo: email, subject: "New newsletter sign-up", text: `${email} signed up for the newsletter. It was not saved to the database, so please add it to your list.`, html: `<p><strong>${esc(email)}</strong> signed up for the newsletter.</p><p>It was not saved to the database, so please add it to your list.</p>` });
      delivered = true;
    } catch (e) { console.error("[newsletter] email failed", e); }
  }
  if (!delivered) return Response.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 502 });
  return Response.json({ ok: true });
}
