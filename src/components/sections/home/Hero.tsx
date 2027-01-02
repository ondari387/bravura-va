import Image from "next/image";
import { img } from "@/content/images";
import { BookCallButton } from "@/components/layout/Booking";
import { ButtonLink } from "@/components/ui/Button";

/** Full-photo hero. Phones: the whole hero fits one screen, and the photo takes whatever height the words and buttons leave. Desktop: photo fills the right and fades left behind the words. */
export function HomeHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-76px)] flex-col overflow-hidden bg-teal text-white sm:min-h-0 lg:block">
      <div className="relative min-h-[130px] flex-1 sm:h-[440px] sm:flex-none lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[72%] xl:w-[80%]">
        {/* On short phones the photo is narrower, so her whole face stays above the heading. */}
        <div className="absolute inset-0 short-phone:left-[26%]">
          <Image src={img.vaHeadset.src} alt={img.vaHeadset.alt} fill priority sizes="(min-width:1024px) 80vw, 100vw" className="object-cover object-[62%_5%]" />
          <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0D292D_0%,rgba(13,41,45,0)_40%)] short-phone:block" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal via-teal/0 to-teal/0 lg:hidden" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0D292D_2%,rgba(13,41,45,0.93)_20%,rgba(13,41,45,0.5)_37%,rgba(13,41,45,0)_56%)] lg:block" />
      </div>
      <div className="container-x relative -mt-8 pb-5 sm:-mt-10 sm:pb-14 lg:mt-0 lg:flex lg:min-h-[600px] xl:min-h-[660px] lg:items-center lg:py-16">
        <div className="lg:max-w-[460px] xl:max-w-[620px]">
          <h1 className="font-heading font-extrabold tracking-tight text-white">
            <span className="block text-[clamp(1.5rem,8.3vw,2.1rem)] leading-[1.1] text-balance sm:text-5xl lg:text-[2.6rem] lg:leading-[1.08] xl:text-[3.4rem]">Hire a Virtual Assistant You Can Rely On</span>{" "}
            <span className="mt-2 block w-fit whitespace-nowrap bg-aqua px-[0.1em] pb-[0.1em] pt-[0.04em] text-[clamp(2.5rem,14vw,3.4rem)] font-black leading-none text-teal sm:mt-3 sm:text-[5rem] lg:text-[4.5rem] xl:text-[6.25rem]">in 48 Hours</span>
          </h1>
          <p className="mt-3 max-w-[500px] leading-normal sm:mt-6 sm:text-lg sm:leading-relaxed text-aqua-pale lg:mt-7 lg:text-xl lg:leading-relaxed">University-educated, AI-fluent assistants in Kenya, supporting businesses worldwide. From $7 an hour.</p>
          <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:gap-3 sm:flex-row">
            <BookCallButton source="home_hero" variant="orange">Book a Free Consultation</BookCallButton>
            <ButtonLink href="/pricing/#quote" variant="outlineLight">Request a Quote</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
