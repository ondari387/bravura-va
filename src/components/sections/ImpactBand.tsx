import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { img } from "@/content/images";

export function ImpactBand() {
  return (
    <section className="bg-orange text-teal">
      <div className="container-x grid items-center gap-8 py-14 sm:py-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
        <div>
          <h2 className="h-section text-teal">Every Task You Delegate Transforms Someone&apos;s Life</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">The hours you hand over become skilled, paid work for a graduate in Kenya. You get your week back. They build a career.</p>
          <ButtonLink href="/our-impact/" variant="dark" className="mt-7" arrow>See Our Impact</ButtonLink>
        </div>
        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-5xl lg:block"><Image src={img.womanSmiling.src} alt={img.womanSmiling.alt} fill sizes="420px" className="object-cover" /></div>
      </div>
    </section>
  );
}
