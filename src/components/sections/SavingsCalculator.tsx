"use client";
import { useId, useState } from "react";
import { roi, localHourlyCost } from "@/content/roi";
import { BookCallButton } from "@/components/layout/Booking";

const usd = (n: number) => `${n < 0 ? "-" : ""}$${Math.abs(Math.round(n)).toLocaleString("en-US")}`;

function Slider({ label, hint, value, set, min, max, step = 1, format }: {
  label: string; hint?: string; value: number; set: (n: number) => void; min: number; max: number; step?: number; format: (n: number) => string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-white">{label}</label>
        <output htmlFor={id} className="shrink-0 font-heading text-2xl font-extrabold text-aqua">{format(value)}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={format(value)} onChange={(e) => set(Number(e.target.value))} className="mt-3 h-8 w-full cursor-pointer accent-orange" />
      {hint && <p className="text-sm text-white/70">{hint}</p>}
    </div>
  );
}

export function SavingsCalculator({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const [hours, setHours] = useState(20);
  const [worth, setWorth] = useState(75);
  const [local, setLocal] = useState(localHourlyCost);
  const [brief, setBrief] = useState(1);
  const H = heading;

  const month = hours * roi.weeksPerMonth;
  const vaCost = month * roi.vaRate;
  const localCost = month * local;
  const saved = localCost - vaCost;
  const pct = Math.round((1 - roi.vaRate / local) * 100);
  const freeHours = Math.max(0, hours - brief);
  const timeValue = freeHours * roi.weeksPerMonth * worth;
  const workWeeks = Math.round((freeHours * 52) / 40);

  return (
    <section id="savings" className="bg-teal py-16 text-white sm:py-20 lg:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <H className="h-section text-white">See What You&apos;d Save With a Virtual Assistant</H>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">Two things change when you delegate: the work costs less, and you get your own hours back. Move the sliders to see both.</p>
          <div className="mt-9 space-y-7">
            <Slider label="Hours a week you'd hand over" value={hours} set={setHours} min={5} max={40} format={(n) => `${n}`} />
            <Slider label="What an hour of your time is worth" value={worth} set={setWorth} min={20} max={300} step={5} format={(n) => `$${n}`} />
            <Slider label="Full cost of a local admin hire, per hour" hint="Starts at a US estimate: median wage plus benefits." value={local} set={setLocal} min={15} max={60} format={(n) => `$${n}`} />
            <Slider label="Hours a week you'd spend briefing your VA" value={brief} set={setBrief} min={0} max={5} step={0.5} format={(n) => `${n}`} />
          </div>
        </div>

        <div aria-live="polite" className="rounded-5xl bg-white p-6 text-ink sm:p-9">
          <p className="font-semibold text-ink-muted">You&apos;d save, compared with a local hire</p>
          <p className="mt-1 font-heading text-5xl font-extrabold text-teal sm:text-6xl">{usd(saved)}<span className="text-2xl"> /month</span></p>
          <p className="mt-2 text-ink-muted">That&apos;s {usd(saved * 12)} a year, or {pct}% less.</p>
          <div className="mt-7 space-y-4">
            {[["Local hire", localCost, "bg-ink-muted"], ["Tendaji VA", vaCost, "bg-orange"]].map(([l, v, c]) => (
              <div key={l as string}>
                <p className="flex justify-between font-semibold"><span>{l}</span><span>{usd(v as number)} /month</span></p>
                <div className="mt-1.5 h-4 rounded-full bg-aqua-pale"><div className={`h-4 rounded-full ${c}`} style={{ width: `${Math.max(3, ((v as number) / Math.max(localCost, vaCost)) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-7 rounded-3xl bg-aqua-pale p-6">
            <p className="font-heading text-xl font-extrabold">You&apos;d also get {freeHours} hours a week back</p>
            <p className="mt-1 text-ink-muted">That&apos;s {workWeeks} working weeks a year. At ${worth} an hour, the time is worth {usd(timeValue)} a month.</p>
          </div>
          <BookCallButton source="savings_calculator" variant="orange" className="mt-6 w-full">Get My Exact Quote</BookCallButton>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            An estimate, not a quote. Uses our starting rate of ${roi.vaRate} an hour; specialist work can cost more. Local cost starts from the{" "}
            <a href={roi.wageSource} target="_blank" rel="noopener noreferrer" className="underline">US median admin wage</a> of ${roi.usWage} plus{" "}
            <a href={roi.costSource} target="_blank" rel="noopener noreferrer" className="underline">typical benefits</a> (US Bureau of Labor Statistics, 2025).
          </p>
        </div>
      </div>
    </section>
  );
}
