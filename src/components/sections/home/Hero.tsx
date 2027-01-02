import Image from "next/image";
import { img } from "@/content/images";
import { BookCallButton } from "@/components/layout/Booking";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function HomeHero() {
  return (
    <section className="bg-aqua-pale">
      <div className="container-x grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-16">
        <div>
          <h1 className="h-display">Hire a Virtual Assistant You Can Rely On, in 48 Hours</h1>
          <p className="lead mt-6 max-w-xl">University-educated, AI-fluent assistants in Kenya, supporting businesses worldwide. From $7 an hour, with matching and onboarding taken care of.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookCallButton source="home_hero">Book a Free Consultation</BookCallButton>
            <ButtonLink href="/pricing/#quote" variant="secondary">Request a Quote</ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-ink" aria-label="What to expect">
            {["Part-time or full-time", "Hours that overlap with yours", "One assistant or a whole team"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-teal" />{t}</li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-5xl lg:aspect-[9/10]">
          <Image src={img.vaHeadset.src} alt={img.vaHeadset.alt} fill priority sizes="(min-width:1024px) 540px, 92vw" className="object-cover object-[62%_50%]" />
        </div>
      </div>
    </section>
  );
}
