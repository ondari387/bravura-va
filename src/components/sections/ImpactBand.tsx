import Image from "next/image";
import { BookCallButton } from "@/components/layout/Booking";
import { ButtonLink } from "@/components/ui/Button";
import { img } from "@/content/images";

/** Call to action: the photo sits on the right and fades into the panel, so the text always has a clean background. */
export function ImpactBand() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-5xl bg-teal text-white lg:min-h-[520px]">
          <div className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[62%]">
            <Image src={img.vaHeadset.src} alt={img.vaHeadset.alt} fill sizes="(min-width:1024px) 760px, 100vw" className="object-cover object-[60%_35%]" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-teal to-transparent lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-1/2 lg:bg-gradient-to-r" />
          </div>
          <div className="relative p-7 pt-2 sm:p-12 lg:flex lg:min-h-[520px] lg:w-[52%] lg:flex-col lg:justify-center lg:p-16">
            <h2 className="h-section text-white">Every Task You Delegate Transforms Someone&apos;s Life</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">You get your week back. A graduate in Kenya gets skilled, paid work and a career to build on.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookCallButton source="impact_cta">Hand Over Your First Task</BookCallButton>
              <ButtonLink href="/our-impact/" variant="outlineLight">See Our Impact</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
