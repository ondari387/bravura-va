import Image from "next/image";
import Link from "next/link";
import type { ClientCase } from "@/content/clients";
import { Icon } from "@/components/ui/Icon";

export function CaseStudyCards({ items, as: H = "h3" }: { items: ClientCase[]; as?: "h2" | "h3" }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
      {items.map((c, i) => (
        <article key={c.slug} className={`group relative flex flex-col rounded-4xl bg-white p-7 shadow-card transition hover:shadow-lift sm:p-8 ${items.length === 5 && i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${items.length % 2 && i === items.length - 1 ? "md:col-span-2" : ""}`}>
          <div className="flex h-20 items-center"><Image src={c.logo} alt={`${c.name} logo`} width={c.logoW} height={c.logoH} sizes="200px" className="max-h-20 w-auto max-w-[200px] object-contain" />{c.mark && <span className="ml-3 font-heading text-2xl font-extrabold">{c.mark}</span>}</div>
          <p className="mt-6 text-sm font-semibold text-ink-muted">{c.industry}{c.group ? " | Part of our group" : ""}</p>
          <H className="mt-2 text-xl font-extrabold leading-snug"><Link href={`/case-studies/${c.slug}/`} className="after:absolute after:inset-0 hover:text-teal">{c.title}</Link></H>
          <p className="mt-3 leading-relaxed text-ink-muted">{c.summary}</p>
          <dl className="mt-auto flex flex-wrap gap-x-7 gap-y-3 pt-6">
            {c.numbers.map((n) => <div key={n.label} className="flex flex-col-reverse"><dt className="text-sm text-ink-muted">{n.label}</dt><dd className="font-heading text-2xl font-extrabold text-teal">{n.value}</dd></div>)}
          </dl>
          <span aria-hidden="true" className="mt-6 flex items-center gap-1.5 font-heading text-sm font-bold text-teal">Read case study <Icon name="arrowRight" className="h-4 w-4" /></span>
        </article>
      ))}
    </div>
  );
}
