import { steps } from "@/content/shared";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { BookCallButton } from "@/components/layout/Booking";
import { cn } from "@/lib/cn";

/** Four steps on one line. The last stretch is highlighted because it takes 48 hours or less. */
export function HowItWorks({ tone = "pale", cta = true }: { tone?: "pale" | "white" | "off"; cta?: boolean }) {
  return (
    <Section tone={tone}>
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="h-section">Hire in Days, Not Weeks</h2>
        <p className="lead">There&apos;s no job advert, no pile of CVs and no round of interviews to organise. Four short steps and you&apos;re delegating.</p>
      </div>
      <ol className="mt-12 grid lg:grid-cols-4">
        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={s.n} className="relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0 lg:pr-8">
              {!last && <span aria-hidden="true" className={cn("absolute left-6 top-12 h-full w-0.5 lg:left-12 lg:top-6 lg:h-0.5 lg:w-full", i === 2 ? "bg-orange" : "bg-teal/20")} />}
              <span className={cn("relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full", last ? "bg-orange text-teal" : "bg-teal text-white")}><Icon name={s.icon} className="h-5 w-5" /></span>
              <div className="lg:mt-6">
                <h3 className="text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {cta && <div className="mt-12"><BookCallButton source="how_it_works">Start With a Free Call</BookCallButton></div>}
    </Section>
  );
}
