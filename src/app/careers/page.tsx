import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FAQSection } from "@/components/sections/FAQSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { applyHref, hiring } from "@/content/careers";
import { img } from "@/content/images";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Virtual Assistant Jobs in Kenya | Careers at Tendaji VA",
  description: hiring
    ? "We're hiring virtual assistants in Kenya. Work remotely with businesses around the world. See what we look for and apply by email with your CV."
    : "Remote virtual assistant careers in Kenya with Tendaji VA. See the work our assistants do and what we look for.",
  path: "/careers/",
});

const work: { t: string; d: string; i: IconName }[] = [
  { t: "Admin and executive support", d: "Inboxes, calendars, travel, documents and follow-ups.", i: "inbox" },
  { t: "Customer support", d: "Answering questions by email, chat and phone.", i: "headphones" },
  { t: "Data and research", d: "Spreadsheets, CRM records and online research.", i: "database" },
  { t: "Sales and marketing", d: "Lead lists, social media and content.", i: "megaphone" },
  { t: "Online shops and websites", d: "Product listings, orders and website updates.", i: "cart" },
];
const need = [
  "A university degree, and you live in Kenya",
  "Clear written and spoken English",
  "You're organised, and you finish what you start",
  "You're comfortable with email, spreadsheets and online tools, and keen to use AI well",
  "A reliable computer, internet connection and quiet place to work",
  "You keep private information private",
];
const steps = [
  { t: "Send your application", d: "Email us your CV and answer the short questions in the email." },
  { t: "We check your skills", d: "If you look like a good fit, we'll check your written English and the skills the work needs." },
  { t: "We talk", d: "We'll discuss your experience, your hours and the kind of work you enjoy." },
  { t: "We match you with a client", d: "We look for a client whose work suits your skills, then help you get started." },
];
const faqs = [
  { q: "Do I need experience as a virtual assistant?", a: "It helps, but tell us about any work, volunteering or study that shows you're organised and good with people." },
  { q: "Is the work remote?", a: "Yes. You'll work online with clients in other countries, so some roles need hours that overlap with theirs." },
  { q: "Do I have to pay to apply?", a: `No. We never ask applicants for money. If someone asks you to pay for a job with Tendaji VA, it isn't us. Please tell us at ${site.email}.` },
  { q: "What should I send?", a: "Your CV and short answers to the questions in the application email. Please don't send copies of your ID, bank details or passwords." },
];

export default function CareersPage() {
  return (
    <>
      <section className="bg-aqua text-teal">
        <div className="grid lg:min-h-[600px] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:py-16 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-12">
            <div className="[&_*]:!text-teal"><Breadcrumbs items={[{ name: "Careers", href: "/careers/" }]} /></div>
            <h1 className="h-display mt-4 text-teal">{hiring ? "We're Hiring Virtual Assistants in Kenya" : "Virtual Assistant Careers in Kenya"}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
              {hiring ? "Use your degree, work remotely and help businesses around the world get things done." : "We're not taking applications right now. Please check back soon."}
            </p>
            {hiring && (
              <>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={applyHref} variant="dark" className="px-8 py-4 hover:bg-white">Apply by Email</ButtonLink>
                  <ButtonLink href="#apply" variant="secondary" className="px-8 py-4">How to Apply</ButtonLink>
                </div>
                <p className="mt-5">Or send your CV to <a href={site.emailHref} className="font-bold underline underline-offset-4">{site.email}</a></p>
              </>
            )}
          </div>
          <div className="relative min-h-[340px] sm:min-h-[460px]">
            <Image src={img.womanOrange.src} alt={img.womanOrange.alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_36%]" />
          </div>
        </div>
      </section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-section">The Work You&apos;d Do</h2>
            <ul className="mt-8 divide-y divide-teal/10">
              {work.map((w) => (
                <li key={w.t} className="flex items-center gap-5 py-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-aqua text-teal"><Icon name={w.i} className="h-5 w-5" /></span>
                  <div><h3 className="text-lg font-extrabold">{w.t}</h3><p className="text-ink-muted">{w.d}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-section">What We Look For</h2>
            <ul className="mt-8 space-y-5 text-lg">
              {need.map((n) => (
                <li key={n} className="flex gap-4"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-teal" strokeWidth={3} /><span>{n}</span></li>
              ))}
            </ul>
            <p className="mt-8 text-ink-muted">Want to know why this work matters to us? Read about <Link href="/our-impact/" className="font-semibold text-teal underline">our impact in Kenya</Link>.</p>
          </div>
        </div>
      </Section>

      {hiring && (
        <section id="apply" className="scroll-mt-20 bg-teal py-16 text-white sm:py-20 lg:py-24">
          <div className="container-x">
            <h2 className="h-section text-white">How to Apply</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.t}>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-aqua font-heading text-lg font-extrabold text-teal">{i + 1}</span>
                  <h3 className="mt-5 text-xl font-extrabold text-white">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{s.d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex flex-col items-start gap-6 border-t border-white/20 pt-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-lg">Send your CV to <a href={applyHref} className="font-bold text-aqua underline underline-offset-4">{site.email}</a> with the subject &ldquo;Virtual Assistant application&rdquo;.</p>
                <p className="mt-2 text-white/80">We&apos;ll use your details only to consider you for work, as our <Link href="/privacy-policy/" className="underline">privacy policy</Link> explains.</p>
              </div>
              <ButtonLink href={applyHref} variant="orange" className="shrink-0 px-8 py-4">Apply by Email</ButtonLink>
            </div>
          </div>
        </section>
      )}

      <FAQSection faqs={faqs} eyebrow="Applying" title="Questions About Applying" description="If your question isn't here, email us and ask." tone="white" more={false} />
    </>
  );
}
