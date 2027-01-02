import { publishedStats } from "@/content/stats";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ClientLogos } from "./ClientLogos";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
/** A 40-hour week: about 15 hours handed over leaves 25, so the handed-over share starts at 62.5%. */
const keptShare = 62.5;

/** Homepage proof section: a working week, before and after delegating, then the supporting facts. */
export function Results() {
  const facts = publishedStats.filter((s) => s.id !== "hours");
  return (
    <Section tone="white" id="results">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
        <h2 className="h-section">Our Clients Get About 15 Hours Back Every Week</h2>
        <p className="lead">That&apos;s nearly two working days of email, admin and follow-ups that someone else now takes care of.</p>
      </div>

      <figure className="mt-10" aria-label="A 40-hour working week. About 25 hours stay with the client and about 15 hours, most of Thursday and all of Friday, are handed to their assistant.">
        <div aria-hidden="true">
          <div className="grid grid-cols-5 text-sm font-bold text-ink-muted">{days.map((d) => <span key={d} className="pb-2 pl-1">{d}</span>)}</div>
          <div className="relative flex h-24 overflow-hidden rounded-3xl sm:h-28">
            <div className="flex items-center bg-aqua-pale px-4 sm:px-7" style={{ width: `${keptShare}%` }}><span className="font-heading text-base font-extrabold leading-tight text-ink sm:text-2xl">Work only you can do</span></div>
            <div className="flex flex-1 items-center bg-orange px-4 sm:px-7"><span className="font-heading text-base font-extrabold leading-tight text-teal sm:text-2xl">Handed to your VA</span></div>
          </div>
        </div>
        <figcaption className="mt-3 text-sm text-ink-muted">Based on a 40-hour week and our own estimate of the average time saved per client.</figcaption>
      </figure>

      <dl className="mt-12 grid grid-cols-2 gap-x-6 border-t border-teal/15 lg:grid-cols-5">
        {facts.map((s) => (
          <div key={s.id} className="flex flex-col border-b border-teal/15 py-6 last:col-span-2 lg:border-b-0 lg:last:col-span-1">
            <dt className="order-2 mt-1 font-heading font-extrabold">{s.label}</dt>
            <dd className="order-1 font-heading text-4xl font-extrabold text-teal">{s.value}</dd>
            <dd className="order-3 mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 rounded-5xl bg-offwhite p-8 sm:p-10">
        <ClientLogos />
      </div>
      <div className="mt-8 text-center"><ButtonLink href="/case-studies/" variant="dark" arrow>See What We Did for Them</ButtonLink></div>
    </Section>
  );
}

/** Compact one-row version for other pages. */
export function StatsStrip() {
  return (
    <section aria-label="Tendaji VA in numbers" className="bg-teal py-12 text-white">
      <dl className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {publishedStats.map((s) => (
          <div key={s.id} className="flex flex-col-reverse justify-end">
            <dd className="mt-1 text-sm leading-relaxed text-white/75">{s.text}</dd>
            <dt><span className="block font-heading text-5xl font-extrabold text-aqua">{s.value}</span><span className="mt-2 block font-heading text-lg font-bold">{s.label}</span></dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
