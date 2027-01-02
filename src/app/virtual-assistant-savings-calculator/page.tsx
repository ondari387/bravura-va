import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { Section } from "@/components/ui/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { roi, localHourlyCost } from "@/content/roi";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Virtual Assistant Savings Calculator (Free)",
  description: "Free virtual assistant cost calculator. Compare a VA from $7 an hour with a local admin hire and see the money and working weeks you'd get back each year.",
  path: "/virtual-assistant-savings-calculator/",
});

const m = 20 * roi.weeksPerMonth;
const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const faqs = [
  { q: "How much can a virtual assistant save my business?", a: `At 20 hours a week, a $${roi.vaRate}-an-hour assistant costs about ${usd(m * roi.vaRate)} a month. A US admin hire at around $${localHourlyCost} an hour, including benefits, costs about ${usd(m * localHourlyCost)}. That's roughly ${usd(m * (localHourlyCost - roi.vaRate))} a month less. Your figure depends on hours, skills and local pay.` },
  { q: "Where does the local hire cost come from?", a: `It starts from the US median wage for administrative assistants, $${roi.usWage} an hour in May 2025, plus typical employer benefits, both from the US Bureau of Labor Statistics. Move the slider to match pay in your area.` },
  { q: "Why does the calculator ask about briefing time?", a: "Because delegating isn't free of effort. You'll spend some time each week explaining tasks and giving feedback, so we take it off the hours you get back." },
  { q: "Is $7 an hour the final price?", a: "It's our starting rate for general support. Specialist skills, such as bookkeeping or design, and live cover in your time zone can cost more. You get a written quote before you commit." },
];

export default function CalculatorPage() {
  return (
    <>
      <div className="flow-root bg-teal"><div className="container-x pt-8"><Breadcrumbs light items={[{ name: "Savings Calculator", href: "/virtual-assistant-savings-calculator/" }]} /></div></div>
      <div className="[&>section]:!pt-4"><SavingsCalculator heading="h1" /></div>
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2">
          <h2 className="h-section">How We Work It Out</h2>
          <div className="lead space-y-4">
            <p><strong className="text-ink">Money saved</strong> is the monthly cost of a local hire minus the cost of a Tendaji VA assistant for the same hours. We use 52 weeks divided by 12 months.</p>
            <p><strong className="text-ink">Time back</strong> is the hours you hand over, minus the time you spend briefing your assistant.</p>
            <p>We show the two separately. Adding them together would make the number look bigger than it is.</p>
            <p>Read more in <Link href="/blog/how-much-does-a-virtual-assistant-cost/" className="font-semibold text-teal underline">how much a virtual assistant costs</Link> or see our <Link href="/pricing/" className="font-semibold text-teal underline">pricing</Link>.</p>
          </div>
        </div>
      </Section>
      <FAQSection faqs={faqs} title="Savings Calculator FAQs" tone="off" schema />
      <ContactSection formType="quote" title="Get a Quote for Your Hours" submitLabel="Request My Quote" />
    </>
  );
}
