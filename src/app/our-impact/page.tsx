import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Impact | Remote Careers for Kenyan Graduates",
  description: "Every task you delegate to Tendaji VA becomes skilled, paid remote work for a university graduate in Kenya. See how your hours make a difference.",
  path: "/our-impact/",
});

const chain: { t: string; d: string; i: IconName }[] = [
  { t: "You hand over a task", d: "An inbox to sort, a store to update, a list of leads to research. Work that was eating your evenings.", i: "send" },
  { t: "A graduate gets skilled work", d: "It goes to a university-educated professional in Kenya, working remotely for an international business.", i: "graduation" },
  { t: "Skills grow with your business", d: "They learn your tools, your customers and your standards, and carry that experience through their career.", i: "trendingUp" },
  { t: "The benefit travels further", d: "A steady income supports a household, and it's spent in the community around it.", i: "home" },
];
const faqs = [
  { q: "Who are your virtual assistants?", a: "University-educated professionals based in Kenya. We match them with clients by skill, tool experience and communication style." },
  { q: "Does this make the service more expensive?", a: "No. Support starts from $7 an hour per assistant. Lower living costs in Kenya, not lower standards, are what make the difference in price." },
  { q: "How can I make the biggest difference as a client?", a: "Be consistent. Regular hours are more useful to an assistant than occasional bursts, and clear feedback helps them grow into more valuable work for you." },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Our Impact", href: "/our-impact/" }]}
        title="Every Task You Delegate Transforms Someone's Life"
        description="Kenya has talented graduates who are ready for international work. Your to-do list is how they get it."
        image="womanSmiling"
        secondary={{ href: "/services/", label: "See What You Can Delegate" }}
      />
      <Section tone="white">
        <h2 className="h-section max-w-3xl">What Happens When You Hand Something Over</h2>
        <ol className="mt-10 divide-y divide-teal/10 border-y border-teal/10">
          {chain.map((c) => (
            <li key={c.t} className="grid gap-4 py-8 sm:grid-cols-[64px_320px_1fr] sm:items-center sm:gap-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-aqua text-teal"><Icon name={c.i} className="h-6 w-6" /></span>
              <h3 className="text-2xl font-extrabold">{c.t}</h3>
              <p className="text-lg leading-relaxed text-ink-muted">{c.d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="pale">
        <div className="grid gap-10 lg:grid-cols-2">
          <h2 className="h-section">Good for Your Business, Too</h2>
          <div className="lead space-y-4">
            <p>People do their best work when it leads somewhere. An assistant who is learning and progressing has every reason to care about your business, and to stay with it.</p>
            <p>That means fewer handovers, less retraining and someone who knows how you like things done. Read <Link href="/case-studies/" className="font-semibold text-teal underline">what our team has done for clients</Link> or <Link href="/virtual-assistant-savings-calculator/" className="font-semibold text-teal underline">work out what you&apos;d save</Link>.</p>
          </div>
        </div>
      </Section>
      <FAQSection faqs={faqs} title="Questions About Our Impact" tone="white" />
      <CTABand title="Which Task Will You Hand Over First?" description="Tell us what's taking up your week. We'll match you with an assistant within 48 hours, from $7 an hour." />
    </>
  );
}
