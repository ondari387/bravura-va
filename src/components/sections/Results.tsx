import Image from "next/image";
import Link from "next/link";
import { img } from "@/content/images";
import { publishedStats } from "@/content/stats";
import { Section } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ClientLogos } from "./ClientLogos";

/** The everyday work clients hand over. Each row links to the matching service. */
const handedOver: { task: string; detail: string; icon: IconName; href: string }[] = [
  { task: "Inbox and calendar", detail: "Emails sorted, replies drafted, meetings booked", icon: "inbox", href: "/services/inbox-calendar-management/" },
  { task: "Customer messages", detail: "Questions answered and enquiries followed up", icon: "chat", href: "/services/customer-support/" },
  { task: "Data and paperwork", detail: "Records, spreadsheets and documents kept up to date", icon: "database", href: "/services/data-entry-research/" },
  { task: "Website and content", detail: "Articles published, pages and prices updated", icon: "monitor", href: "/services/wordpress-virtual-assistant/" },
];

/** Homepage proof section: the time clients save, the work behind it, the supporting facts and client logos. */
export function Results() {
  const facts = publishedStats.filter((s) => s.id !== "hours");
  return (
    <Section tone="white" id="results">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="h-section">Get Up to 40 Hours Back Every Week</h2>
          <p className="lead mt-5 max-w-lg">A full-time assistant adds a whole working week to yours. Not ready for that? Start part-time. Our clients save about 15 hours a week on average.</p>
          <ul className="mt-6 divide-y divide-teal/10">
          {handedOver.map((h) => (
            <li key={h.href}>
              <Link href={h.href} className="group flex items-center gap-5 py-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-aqua text-teal transition group-hover:bg-orange"><Icon name={h.icon} className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><span className="block font-heading text-lg font-extrabold">{h.task}</span><span className="text-ink-muted">{h.detail}</span></span>
                <Icon name="arrowRight" className="h-5 w-5 shrink-0 text-teal transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted">40 hours is based on a full-time assistant. The 15-hour average is our own estimate.</p>
        </div>
        <div className="relative order-first aspect-[4/3] overflow-hidden rounded-5xl lg:order-last lg:aspect-[4/5]">
          <Image src={img.vaHomeOffice.src} alt={img.vaHomeOffice.alt} fill sizes="(min-width:1024px) 560px, 92vw" className="object-cover object-[46%_50%]" />
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-x-6 border-t border-teal/15 lg:grid-cols-5">
        {facts.map((s) => (
          <div key={s.id} className="flex flex-col border-b border-teal/15 py-6 last:col-span-2 lg:border-b-0 lg:last:col-span-1">
            <dt className="order-2 mt-1 font-heading font-extrabold">{s.label}</dt>
            <dd className="order-1 font-heading text-4xl font-extrabold text-teal">{s.value}</dd>
            <dd className="order-3 mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 rounded-[1.75rem] bg-offwhite p-4 sm:rounded-5xl sm:p-8">
        <h3 className="mb-4 text-center text-lg font-extrabold sm:mb-6 sm:text-xl">Businesses We&apos;ve Worked With</h3>
        <ClientLogos />
      </div>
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
