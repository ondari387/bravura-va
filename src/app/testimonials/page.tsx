import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Testimonials } from "@/components/sections/Testimonials";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CTABand } from "@/components/sections/CTABand";
import { publishedTestimonials } from "@/content/testimonials";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Client Reviews and Testimonials | Tendaji VA",
  description: "Read genuine client reviews of the team behind Tendaji VA, including Google reviews of Bravura, our design and development company. No invented ratings.",
  path: "/testimonials/",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Testimonials", href: "/testimonials/" }]}
        eyebrow="Testimonials"
        title="Real Feedback From Real Clients. Nothing Else."
        description={publishedTestimonials.length ? "These are public Google reviews of Bravura, our design and development company, quoted word for word. The same team supports Tendaji VA clients." : "We're a new company, and we've chosen not to fill this page with placeholder praise. Verified testimonials will appear here as our clients share their experiences."}
        compact
      />
      <Testimonials tone="off" />
      <Section tone="white">
        <SectionHeading eyebrow="Our standard" title="How We Handle Reviews" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {[
            { t: "Genuine clients only", d: "Every review comes from a real client of our team, and we say where it was left.", i: "userCheck" as const },
            { t: "Permission or public source", d: "Direct testimonials need written consent. Google reviews are public, and we link to them.", i: "checkCircle" as const },
            { t: "No invented ratings", d: "We don't fabricate star ratings or review counts on this site or in search markup.", i: "shield" as const },
          ].map((x) => (
            <div key={x.t} className="rounded-3xl bg-offwhite p-7 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-aqua text-teal"><Icon name={x.i} className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-extrabold">{x.t}</h3>
              <p className="mt-2 text-ink-muted">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>
      <CTABand title="Ready to Hand Something Over?" description="Tell us what's taking up your week and we'll match you with an assistant within 48 hours." />
    </>
  );
}
