"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TASKS_STORAGE_KEY } from "@/components/forms/EnquiryForm";
import { BookCallButton } from "@/components/layout/Booking";
import { Icon } from "@/components/ui/Icon";
import { delegateTasks } from "@/content/shared";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/** Closing section: visitors tap the tasks they'd hand over and the list is carried into the enquiry form. */
export function CTABand({
  title = "What Would You Hand Over First?",
  description = "Tap the jobs taking up your week. We'll match you with an assistant within 48 hours, from $7 an hour.",
}: { title?: string; description?: string }) {
  const [picked, setPicked] = useState<string[]>([]);
  const router = useRouter();
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  const go = () => {
    try { sessionStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(picked)); } catch { /* ignore */ }
    track("delegate_checklist_submit", { count: picked.length });
    router.push(`/contact/?tasks=${picked.map(encodeURIComponent).join(",")}#enquiry`);
  };
  const link = "font-bold text-teal underline underline-offset-4 hover:text-ink";
  return (
    <section className="bg-aqua-pale py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="h-section">{title}</h2>
          <p className="lead mx-auto mt-4 max-w-2xl">{description}</p>
          <div role="group" aria-label="Tasks you'd like to hand over" className="mt-9 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {delegateTasks.map((t) => {
              const on = picked.includes(t);
              return (
                <button key={t} type="button" aria-pressed={on} onClick={() => toggle(t)} className={cn("flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition sm:px-6 sm:text-lg", on ? "bg-teal text-white" : "bg-white text-ink hover:bg-aqua")}>
                  {on && <Icon name="check" className="h-4 w-4" />}{t}
                </button>
              );
            })}
          </div>
          <div className="mt-10 flex min-h-[3.5rem] flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6" aria-live="polite">
            {picked.length > 0 ? (
              <button type="button" onClick={go} className="flex items-center gap-2 rounded-full bg-orange px-8 py-4 font-heading font-bold text-teal transition hover:bg-aqua">
                Get Help With {picked.length === 1 ? "This" : `These ${picked.length}`} <Icon name="arrowRight" className="h-4 w-4" />
              </button>
            ) : (
              <BookCallButton source="cta_band" variant="dark">Book a Free Consultation</BookCallButton>
            )}
            <a href="/pricing/#quote" className={link}>Request a quote</a>
          </div>
        </div>
      </div>
    </section>
  );
}
