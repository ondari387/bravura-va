import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home/Hero";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";
import { Results } from "@/components/sections/Results";
import { Delegate } from "@/components/sections/home/Delegate";
import { Reasons } from "@/components/sections/home/Reasons";
import { Directory } from "@/components/sections/home/Directory";
import { CaseStudyCards } from "@/components/sections/CaseStudyCards";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PricingCards } from "@/components/sections/PricingCards";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { Testimonials } from "@/components/sections/Testimonials";
import { HumanAI } from "@/components/sections/HumanAI";
import { ImpactBand } from "@/components/sections/ImpactBand";
import { FAQSection } from "@/components/sections/FAQSection";
import { HiringBand } from "@/components/sections/HiringBand";
import { ContactSection } from "@/components/sections/ContactSection";
import { Section, SectionHeading } from "@/components/ui/Section";
import { homeFaqs } from "@/content/faqs";
import { clients } from "@/content/clients";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Virtual Assistant Services From $7 an Hour | Tendaji VA",
  description: "University-educated virtual assistants in Kenya from $7 an hour, matched within 48 hours. Admin, customer support and Shopify help for US, UK and global teams.",
  path: "/",
});

/**
 * Homepage order follows the questions a buyer asks:
 * Does it work? What can you do? Why you? What does it cost? How does it start? Who says so? What else should I know?
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ToolsMarquee />
      <Results />
      <Delegate />
      <Reasons />
      <Section tone="off" id="pricing">
        <SectionHeading title="Virtual Assistants From $7 an Hour" description="Choose hourly help or a monthly package. Every arrangement is quoted in writing before you commit." />
        <div className="mt-12"><PricingCards /></div>
        <p className="mt-8 text-center text-ink-muted"><a href="/pricing/" className="font-semibold text-teal underline">How pricing works</a></p>
      </Section>
      <SavingsCalculator />
      <HowItWorks tone="white" />
      <Section tone="off">
        <SectionHeading title="How We've Helped Real Businesses" description="What was slowing them down, what our team took on and what changed." />
        <div className="mt-12"><CaseStudyCards items={clients} /></div>
      </Section>
      <Testimonials />
      <HumanAI />
      <FAQSection faqs={homeFaqs.slice(0, 8)} tone="white" />
      <Directory />
      <ImpactBand />
      <ContactSection />
      <HiringBand />
    </>
  );
}
