import { stats, publishedStats } from "@/content/stats";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { WorldMap } from "./International";
import { ClientLogos } from "./ClientLogos";

const get = (id: string) => stats.find((s) => s.id === id)!;

/** Homepage proof section: client logos and headline numbers. */
export function Results() {
  const biz = get("businesses"), rating = get("rating"), match = get("match"), countries = get("countries");
  const extra = publishedStats.filter((s) => ["specialists", "satisfaction", "hours"].includes(s.id));
  return (
    <Section tone="off" id="results">
      <SectionHeading title="Businesses We've Helped Move Faster" description="Our assistants, designers and developers work as one team. Here's who they've supported and what you can count on." />
      <ClientLogos className="mt-12" />
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-4xl bg-teal p-8 text-white sm:p-10 lg:col-span-7">
          <div>
            <p className="font-heading text-7xl font-extrabold text-aqua sm:text-8xl">{biz.value}</p>
            <h3 className="mt-3 text-2xl font-extrabold text-white">{biz.label}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-white/80">{biz.text}</p>
          </div>
          <ButtonLink href="/case-studies/" variant="outlineLight" className="mt-8 self-start" arrow>Read the Case Studies</ButtonLink>
        </div>
        <div className="rounded-4xl bg-orange p-8 text-teal sm:p-10 lg:col-span-5">
          <div aria-hidden="true" className="flex gap-1">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" className="h-6 w-6 fill-teal text-teal" />)}</div>
          <p className="mt-4 font-heading text-7xl font-extrabold">{rating.value}</p>
          <h3 className="mt-3 text-2xl font-extrabold text-teal">{rating.label}</h3>
          <p className="mt-2 leading-relaxed">{rating.text}</p>
        </div>
        <div className="rounded-4xl bg-aqua p-8 text-teal sm:p-10 lg:col-span-5">
          <p className="font-heading text-7xl font-extrabold">{match.value}</p>
          <h3 className="mt-3 text-2xl font-extrabold text-teal">{match.label}</h3>
          <p className="mt-2 leading-relaxed">{match.text}</p>
        </div>
        <div className="grid items-center gap-6 rounded-4xl bg-white p-8 shadow-card sm:grid-cols-[0.8fr_1.2fr] sm:p-10 lg:col-span-7">
          <div>
            <p className="font-heading text-7xl font-extrabold text-teal">{countries.value}</p>
            <h3 className="mt-3 text-2xl font-extrabold">{countries.label}</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">{countries.text}</p>
          </div>
          <WorldMap />
        </div>
        {extra.map((s) => (
          <div key={s.id} className="rounded-4xl bg-aqua-pale p-8 sm:p-10 lg:col-span-6">
            <p className="font-heading text-6xl font-extrabold text-teal">{s.value}</p>
            <h3 className="mt-3 text-xl font-extrabold">{s.label}</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">{s.text}</p>
          </div>
        ))}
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
