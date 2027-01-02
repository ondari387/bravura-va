import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clients, clientBySlug, checked } from "@/content/clients";
import { serviceBySlug, industryBySlug } from "@/content/catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { BookCallButton } from "@/components/layout/Booking";
import { CaseStudyCards } from "@/components/sections/CaseStudyCards";
import { CTABand } from "@/components/sections/CTABand";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => clients.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = clientBySlug(slug);
  return c ? pageMeta({ title: c.metaTitle, description: c.metaDescription, path: `/case-studies/${slug}/`, type: "article" }) : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = clientBySlug(slug);
  if (!c) notFound();
  const path = `/case-studies/${slug}/`;
  const at = clients.indexOf(c);
  const more = [1, 2, 3].map((i) => clients[(at + i) % clients.length]);
  const numbers = c.hoursSaved ? [{ value: c.hoursSaved, label: "saved each week (our estimate)" }, ...c.numbers] : c.numbers;
  const links = [
    ...c.services.map((s) => serviceBySlug(s)).filter(Boolean).map((s) => ({ href: `/services/${s!.slug}/`, label: s!.name })),
    ...c.industries.map((s) => industryBySlug(s)).filter(Boolean).map((s) => ({ href: `/industries/${s!.slug}/`, label: `VAs for ${s!.name}` })),
  ];
  return (
    <>
      <section className="bg-aqua-pale">
        <div className="container-x grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Breadcrumbs items={[{ name: "Case Studies", href: "/case-studies/" }, { name: c.name, href: path }]} />
            <h1 className="h-section">{c.title}</h1>
            <p className="lead mt-5 max-w-2xl">{c.summary}</p>
          </div>
          <div className="rounded-5xl bg-white p-8 shadow-card">
            <div className="flex h-36 items-center justify-center"><Image src={c.logo} alt={`${c.name} logo`} width={c.logoW} height={c.logoH} priority sizes="300px" className="max-h-36 w-auto max-w-full object-contain" />{c.mark && <span className="ml-4 font-heading text-3xl font-extrabold">{c.mark}</span>}</div>
            <dl className="mt-6 space-y-2 border-t border-teal/10 pt-5 text-[15px]">
              <div className="flex justify-between gap-4"><dt className="text-ink-muted">Industry</dt><dd className="text-right font-semibold">{c.industry}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink-muted">Based in</dt><dd className="text-right font-semibold">{c.location}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink-muted">Website</dt><dd><a href={c.url} target="_blank" rel="noopener" className="font-semibold text-teal underline">{c.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</a></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="Key numbers" className="bg-teal py-10 text-white">
        <dl className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {numbers.map((n) => <div key={n.label} className="flex flex-col-reverse justify-end"><dt className="text-white/80">{n.label}</dt><dd className="font-heading text-5xl font-extrabold text-aqua">{n.value}</dd></div>)}
        </dl>
      </section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="min-w-0">
            <h2 className="h-section">The Problem</h2>
            <div className="lead mt-5 space-y-4">{c.problem.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}</div>

            <h2 className="h-section mt-14">What Our Team Took On</h2>
            <dl className="mt-6 divide-y divide-teal/10 border-y border-teal/10">
              {c.solution.map((s) => (
                <div key={s.title} className="grid gap-2 py-6 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="font-heading text-lg font-extrabold">{s.title}</dt><dd className="leading-relaxed text-ink-muted">{s.text}</dd>
                </div>
              ))}
            </dl>

            <h2 className="h-section mt-14">What Changed</h2>
            <ul className="mt-6 space-y-3">{c.outcome.map((o) => <li key={o} className="flex gap-3 text-lg"><Icon name="checkCircle" className="mt-1 h-5 w-5 shrink-0 text-teal" />{o}</li>)}</ul>
            <p className="mt-8 text-sm text-ink-muted">
              {c.group ? "Bravura is part of the Tendaji VA group, so this is our own company's story rather than an outside client's. " : "This work was delivered by our team at Bravura, the design and development company in the Tendaji VA group. "}
              Figures were checked on <time dateTime={checked}>2 January 2027</time>.
            </p>
          </div>
          <aside className="h-fit rounded-4xl bg-aqua-pale p-7 lg:sticky lg:top-28">
            <h2 className="text-xl font-extrabold">Work off their plate</h2>
            <ul className="mt-4 space-y-2.5">{c.offPlate.map((o) => <li key={o} className="flex gap-2.5 text-[15px]"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-teal" />{o}</li>)}</ul>
            <h2 className="mt-8 text-xl font-extrabold">Get similar support</h2>
            <ul className="mt-3 space-y-2">{links.map((l) => <li key={l.href}><Link href={l.href} className="font-semibold text-teal underline underline-offset-2">{l.label}</Link></li>)}</ul>
            <BookCallButton source={`case_${slug}`} className="mt-7 w-full">Talk to Us</BookCallButton>
          </aside>
        </div>
      </Section>

      <Section tone="off">
        <h2 className="h-section">More Case Studies</h2>
        <div className="mt-10"><CaseStudyCards items={more} /></div>
      </Section>
      <CTABand title="What Would You Hand Over First?" description="Tell us what's taking up your week. We'll match you with an assistant within 48 hours, from $7 an hour." />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: c.title, description: c.metaDescription,
        image: [`${site.url}${c.logo}`], datePublished: checked, dateModified: checked, url: absoluteUrl(path), mainEntityOfPage: absoluteUrl(path),
        author: { "@id": `${site.url}/#organization` }, publisher: { "@id": `${site.url}/#organization` },
        about: { "@type": "Organization", name: c.name, url: c.url }, inLanguage: "en",
      }} />
    </>
  );
}
