import Image from "next/image";
import { img } from "@/content/images";
import { BookCallButton } from "@/components/layout/Booking";
import { ButtonLink } from "@/components/ui/Button";

/** Full-photo hero. Phones: photo on top fading into the teal. Desktop: photo fills the right and fades left behind the words. */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-teal text-white">
      <div className="relative h-[330px] sm:h-[440px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[72%] xl:w-[80%]">
        <Image src={img.vaHeadset.src} alt={img.vaHeadset.alt} fill priority sizes="(min-width:1024px) 80vw, 100vw" className="object-cover object-[62%_5%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal via-teal/0 to-teal/0 lg:hidden" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0D292D_2%,rgba(13,41,45,0.93)_20%,rgba(13,41,45,0.5)_37%,rgba(13,41,45,0)_56%)] lg:block" />
      </div>
      <div className="container-x relative -mt-10 pb-14 lg:mt-0 lg:flex lg:min-h-[600px] xl:min-h-[660px] lg:items-center lg:py-16">
        <div className="lg:max-w-[460px] xl:max-w-[620px]">
          <h1 className="font-heading font-extrabold tracking-tight text-white">
            <span className="block text-[2.1rem] leading-[1.1] text-balance sm:text-5xl lg:text-[2.6rem] lg:leading-[1.08] xl:text-[3.4rem]">Hire a Virtual Assistant You Can Rely On</span>{" "}
            <span className="mt-2 block whitespace-nowrap text-[clamp(2.5rem,14.5vw,3.5rem)] font-black leading-none text-orange sm:text-[5.5rem] lg:mt-3 lg:text-[5rem] xl:text-[6.75rem]">in 48 Hours</span>
          </h1>
          <p className="mt-6 max-w-[500px] text-lg leading-relaxed text-aqua-pale lg:mt-7 lg:text-xl lg:leading-relaxed">University-educated, AI-fluent assistants in Kenya, supporting businesses worldwide. From $7 an hour.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookCallButton source="home_hero" variant="orange">Book a Free Consultation</BookCallButton>
            <ButtonLink href="/pricing/#quote" variant="outlineLight">Request a Quote</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
