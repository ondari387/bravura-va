import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/ui/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { pageMeta, serviceSchema } from "@/lib/seo";

const description = "Hire AI-fluent virtual assistants in Kenya from $7 an hour. They use ChatGPT, Claude, Canva and Zapier to work faster, and check every output by hand.";
export const metadata: Metadata = pageMeta({ title: "AI-Fluent Virtual Assistants From $7/hr", description, path: "/ai-fluent-virtual-assistants/" });

const rows = [
  ["Inbox", "Drafts replies and summarises long threads", "Checks tone and facts, decides what's urgent, sends"],
  ["Customer support", "Suggests answers from your help articles", "Handles upset customers and anything unusual"],
  ["Research", "Gathers and sorts information quickly", "Opens the sources and removes what's wrong"],
  ["Content", "Produces outlines and first drafts", "Edits to your voice and verifies every claim"],
  ["Meetings", "Turns recordings into notes", "Confirms actions, assigns them and follows up"],
  ["Data", "Cleans lists and suggests formulas", "Spot-checks results before they reach your CRM"],
  ["Repeat admin", "Moves data between apps with Zapier or Make", "Watches for failures and fixes them"],
];
const skills = [
  ["Clear prompting", "Giving AI tools the context, examples and limits they need to produce usable work."],
  ["Fact-checking", "Treating AI output as a draft, and checking names, numbers and sources before anyone sees it."],
  ["Simple automation", "Connecting everyday apps so information moves without copying and pasting."],
  ["Data care", "Knowing what must never go into an AI tool, and asking when it isn't clear."],
  ["Choosing the right tool", "Knowing when AI saves time, and when doing it by hand is faster."],
];
const faqs = [
  { q: "What is an AI-fluent virtual assistant?", a: "A human assistant who uses AI tools confidently as part of their normal work. AI helps with drafting, summarising and sorting. The assistant makes the decisions, checks the output and is responsible for the result." },
  { q: "How is this different from an AI assistant or chatbot?", a: "A chatbot is software that answers on its own. Here you work with a person, who understands your business, asks questions, handles exceptions and follows through. AI is one of their tools." },
  { q: "How much does an AI-fluent virtual assistant cost?", a: "From $7 an hour per assistant. More specialised work, such as building automations, can cost more. We confirm your price in writing before you commit." },
  { q: "Will you put my business data into AI tools?", a: "Only with your approval, and only in the tools you've agreed to. We don't put confidential or customer data into AI tools you haven't cleared." },
  { q: "Can I ask for no AI at all?", a: "Yes. Tell us during onboarding and your assistant will work without it." },
];

export default function AiFluentPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "AI-Fluent VAs", href: "/ai-fluent-virtual-assistants/" }]}
        title="AI-Fluent Virtual Assistants"
        tagline="The speed of AI, with a person who answers for the work."
        description="Our university-educated assistants in Kenya know how to use tools such as ChatGPT, Claude, Canva and Zapier. You get more done in the same hours, from $7 an hour, without having to become the AI expert yourself."
        image="womanTyping"
        secondary={{ href: "/virtual-assistant-savings-calculator/", label: "See What You'd Save" }}
      />
      <Section tone="white">
        <h2 className="h-section max-w-3xl">What AI Does, and What Your Assistant Does</h2>
        <p className="lead mt-4 max-w-2xl">AI is quick at first drafts and poor at knowing when it&apos;s wrong. That&apos;s why a person finishes every job.</p>
        <div className="mt-10 overflow-x-auto rounded-3xl ring-1 ring-teal/10" tabIndex={0} role="region" aria-label="How AI and your assistant share the work">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-teal text-white"><tr>{["Task", "AI helps with", "Your assistant"].map((h) => <th key={h} scope="col" className="px-6 py-4 font-heading font-bold">{h}</th>)}</tr></thead>
            <tbody>{rows.map(([a, b, c]) => <tr key={a} className="border-t border-teal/10 align-top"><th scope="row" className="px-6 py-4 font-heading font-extrabold">{a}</th><td className="px-6 py-4 text-ink-muted">{b}</td><td className="bg-aqua-pale px-6 py-4">{c}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section tone="off">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="h-section">What We Mean by AI-Fluent</h2>
            <p className="lead mt-4">Opening a chatbot isn&apos;t a skill. These five things are.</p>
          </div>
          <dl className="divide-y divide-teal/10 border-y border-teal/10">
            {skills.map(([t, d]) => <div key={t} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6"><dt className="font-heading text-lg font-extrabold">{t}</dt><dd className="leading-relaxed text-ink-muted">{d}</dd></div>)}
          </dl>
        </div>
      </Section>
      <Section tone="teal">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="h-section text-white">You Decide Where AI Is Allowed</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">Before work starts, we agree which tools your assistant may use and for which tasks. Confidential and customer data stays out of any tool you haven&apos;t approved.</p>
          </div>
          <div className="space-y-3">
            {["Approved tools only", "Every output checked by a person", "No AI at all, if you prefer"].map((t) => <p key={t} className="flex items-center gap-3 text-lg font-semibold"><Icon name="checkCircle" className="h-6 w-6 shrink-0 text-aqua" />{t}</p>)}
            <ButtonLink href="/human-ai-virtual-assistants/" variant="outlineLight" className="!mt-7" arrow>How We Use AI Responsibly</ButtonLink>
          </div>
        </div>
      </Section>
      <FAQSection faqs={faqs} title="AI-Fluent VA FAQs" tone="white" schema />
      <Section tone="pale" className="!py-12"><p className="text-center text-lg">Popular with <Link href="/services/administrative-support/" className="font-semibold text-teal underline">admin</Link>, <Link href="/services/customer-support/" className="font-semibold text-teal underline">customer support</Link>, <Link href="/services/data-entry-research/" className="font-semibold text-teal underline">research</Link> and <Link href="/services/content-writing/" className="font-semibold text-teal underline">content</Link> work.</p></Section>
      <CTABand title="Meet an Assistant Who Already Knows the Tools" description="Tell us what you'd like to hand over. We'll match you within 48 hours." />
      <JsonLd data={serviceSchema({ name: "AI-fluent virtual assistants", description, path: "/ai-fluent-virtual-assistants/", serviceType: "Virtual assistant services" })} />
    </>
  );
}
