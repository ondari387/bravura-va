"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { img } from "@/content/images";
import { isEmail, isPhone } from "@/lib/forms";
import { getAttribution } from "@/lib/attribution";
import { track } from "@/lib/analytics";

/**
 * Lead pop-up: collects an email address and phone number.
 *
 * SHOW_AFTER_SECONDS    time on the site before it appears.
 * REPEAT_AFTER_SECONDS  null = once closed, it stays closed for the rest of the visit.
 *                       A number (e.g. 15) = it comes back that many seconds after each close.
 * After someone sends their details it never shows to them again.
 * On phones it is a small card at the bottom, because Google discourages pop-ups that cover the page.
 */
const SHOW_AFTER_SECONDS = 15;
const REPEAT_AFTER_SECONDS: number | null = null;

/** Own style, because the shared orange button turns dark teal on hover and would vanish on this panel. */
const popupButton = "flex w-full items-center justify-center rounded-full bg-orange px-6 py-4 font-heading text-base font-bold text-teal transition hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-aqua disabled:cursor-wait disabled:opacity-70";

const DONE = "tva-lead-done";
const CLOSED = "tva-lead-closed";
const SKIP = ["/careers/", "/contact", "/book-a-call", "/privacy-policy", "/terms-of-service", "/cookie-policy", "/data-protection", "/compose"];

export function LeadPopup() {
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<{ email?: string; phone?: string; form?: string }>({});
  const [state, setState] = useState<"idle" | "sending" | "ok">("idle");
  const closedAt = useRef<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (visible || SKIP.some((p) => pathname.startsWith(p))) return;
    const timer = window.setInterval(() => {
      const now = performance.now();
      if (now < SHOW_AFTER_SECONDS * 1000) return;
      if (closedAt.current !== null && (REPEAT_AFTER_SECONDS === null || now - closedAt.current < REPEAT_AFTER_SECONDS * 1000)) return;
      try {
        if (localStorage.getItem(DONE)) return;
        if (REPEAT_AFTER_SECONDS === null && sessionStorage.getItem(CLOSED)) return;
        // On phones the cookie notice uses the same space, so wait for that choice first.
        if (window.innerWidth < 768 && !localStorage.getItem("bva-consent")) return;
      } catch { /* storage blocked: fall back to this page view only */ }
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      // Don't interrupt someone who is typing.
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) return;
      lastFocus.current = document.activeElement as HTMLElement;
      setVisible(true);
      track("lead_popup_open", { page: pathname });
    }, 500);
    return () => window.clearInterval(timer);
  }, [visible, pathname]);

  const close = () => {
    closedAt.current = performance.now();
    try { sessionStorage.setItem(CLOSED, "1"); } catch { /* ignore */ }
    setVisible(false);
    track("lead_popup_close", { sent: state === "ok" ? "yes" : "no" });
    lastFocus.current?.focus?.();
  };

  useEffect(() => {
    if (!visible) return;
    box.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !box.current || window.innerWidth < 768) return;
      const f = box.current.querySelectorAll<HTMLElement>('a,button,input:not([tabindex="-1"])');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, state]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isEmail(email)) next.email = "Please enter a valid email address.";
    if (!isPhone(phone)) next.phone = "Please enter your number with the country code.";
    setErrors(next);
    if (next.email || next.phone) return;
    setState("sending");
    try {
      const r = await fetch("/api/enquiry/", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "popup", name: "Website visitor", email, phone, consent: true, website: hp,
          message: "Pop-up request: match me with a virtual assistant.",
          page: pathname, utm: getAttribution(), elapsedMs: Math.round(performance.now()),
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error);
      try { localStorage.setItem(DONE, "1"); } catch { /* ignore */ }
      setState("ok");
      track("generate_lead", { form: "popup" });
    } catch (err) {
      setState("idle");
      setErrors({ form: (err instanceof Error && err.message) || "That didn't send. Please try again or message us on WhatsApp." });
    }
  }

  if (!visible) return null;
  const field = "w-full rounded-2xl border-0 bg-white px-5 py-3.5 text-base text-ink placeholder:text-ink-muted focus:outline-none focus:ring-4 focus:ring-aqua";

  return (
    <div className="pointer-events-none fixed inset-0 z-[95] flex items-end justify-center p-3 md:items-center md:p-6">
      <div aria-hidden="true" onClick={close} className="pointer-events-auto absolute inset-0 hidden bg-teal/70 md:block" />
      <div
        ref={box} tabIndex={-1} role="dialog" aria-modal={window.innerWidth >= 768} aria-labelledby="lead-popup-title"
        className="pointer-events-auto relative grid w-full max-w-md animate-fade-up overflow-hidden rounded-4xl bg-teal text-white shadow-lift outline-none md:max-w-4xl md:grid-cols-2"
      >
        <div className="relative hidden min-h-[520px] md:block">
          <Image src={img.womanBlue.src} alt="" fill sizes="450px" className="object-cover" />
        </div>
        <div className="p-5 pr-16 md:flex md:flex-col md:justify-center md:p-10">
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-orange hover:text-teal">
            <Icon name="x" className="h-5 w-5" />
          </button>
          {state === "ok" ? (
            <div role="status">
              <h2 id="lead-popup-title" className="font-heading text-2xl font-extrabold text-white md:text-4xl">Thank you. We&apos;ll be in touch.</h2>
              <p className="mt-3 text-white/80">Someone from our Nairobi team will contact you to talk through your tasks and match you with an assistant.</p>
              <button type="button" onClick={close} className={`${popupButton} mt-6`}>Back to the site</button>
            </div>
          ) : (
            <>
              <h2 id="lead-popup-title" className="font-heading text-xl font-extrabold leading-tight text-white md:text-4xl">Hire one VA or ten. Matched in 48 hours.</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80 md:mt-4 md:text-lg">
                University-educated, AI-fluent assistants in Kenya, from $7 an hour. Tell us where to reach you and we&apos;ll find your match.
              </p>
              <form onSubmit={submit} noValidate className="-mr-11 mt-4 space-y-3 md:mr-0 md:mt-7">
                <div>
                  <label htmlFor="lp-email" className="sr-only">Email address</label>
                  <input id="lp-email" type="email" autoComplete="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "lp-email-err" : undefined} className={field} />
                  {errors.email && <p id="lp-email-err" role="alert" className="mt-1.5 text-sm text-orange">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="lp-phone" className="sr-only">Phone number</label>
                  <input id="lp-phone" type="tel" autoComplete="tel" placeholder="Phone number, with country code" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "lp-phone-err" : undefined} className={field} />
                  {errors.phone && <p id="lp-phone-err" role="alert" className="mt-1.5 text-sm text-orange">{errors.phone}</p>}
                </div>
                <input aria-hidden="true" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} className="absolute -left-[9999px] h-0 w-0" />
                <button type="submit" disabled={state === "sending"} className={popupButton}>
                  {state === "sending" ? "Sending..." : "Match Me With a VA"}
                </button>
                {errors.form && <p role="alert" className="text-sm text-orange">{errors.form}</p>}
                <p className="text-xs leading-relaxed text-white/70">We&apos;ll only use these details to contact you about your request. <Link href="/privacy-policy/" className="underline">Privacy Policy</Link></p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
