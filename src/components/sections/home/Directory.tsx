import Link from "next/link";
import { industries, markets, priorityIndustries } from "@/content/catalog";
import { getPostMetas } from "@/lib/blog";
import { Section } from "@/components/ui/Section";

const guides = [
  "what-does-a-virtual-assistant-do",
  "how-much-does-a-virtual-assistant-cost",
  "best-virtual-assistant-services-for-us-startups",
  "virtual-assistant-agency-vs-freelancer",
  "ai-virtual-assistant-vs-human-virtual-assistant",
];

/** Three short link lists that replace the old industries, countries and blog sections on the homepage. */
export function Directory() {
  const metas = getPostMetas();
  const cols: { title: string; links: [string, string][]; all: [string, string]; two?: boolean }[] = [
    { title: "By industry", two: true, links: priorityIndustries.map((s) => industries.find((i) => i.slug === s)!).map((i) => [i.name, `/industries/${i.slug}/`]), all: ["All industries", "/industries/"] },
    { title: "By country", links: [...markets.map((m) => [m.name, m.href] as [string, string]), ["Kenya", "/virtual-assistant-kenya/"]], all: ["Working across time zones", "/virtual-assistants/"] },
    { title: "Popular guides", links: guides.map((s) => metas.find((m) => m.slug === s)).filter(Boolean).map((m) => [m!.title, `/blog/${m!.slug}/`]), all: ["All articles", "/blog/"] },
  ];
  return (
    <Section tone="off">
      <h2 className="h-section max-w-2xl">Find Support for Your Kind of Business</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr] lg:gap-14">
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="border-b-2 border-teal pb-3 text-lg font-extrabold">{c.title}</h3>
            <ul className={c.two ? "mt-3 grid gap-x-8 sm:grid-cols-2" : "mt-3"}>
              {c.links.map(([label, href]) => <li key={href}><Link href={href} className="block py-2 leading-snug text-ink hover:text-teal hover:underline">{label}</Link></li>)}
            </ul>
            <Link href={c.all[1]} className="mt-3 inline-block font-bold text-teal underline underline-offset-4">{c.all[0]}</Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
