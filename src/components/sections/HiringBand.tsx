import { ButtonLink } from "@/components/ui/Button";
import { hiring } from "@/content/careers";

/** "We're hiring" section for people looking for work. Hidden when `hiring` is false in src/content/careers.ts. */
export function HiringBand() {
  if (!hiring) return null;
  return (
    <section className="bg-aqua py-12 text-teal sm:py-14">
      <div className="container-x flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-2xl">
          <h2 className="h-section text-teal">We&apos;re Hiring Virtual Assistants</h2>
          <p className="mt-3 text-lg leading-relaxed">Are you a graduate in Kenya who&apos;s organised, writes well and likes helping people? Work remotely with businesses around the world.</p>
        </div>
        <ButtonLink href="/careers/" variant="dark" className="shrink-0 px-8 py-4 hover:bg-white" arrow>See How to Apply</ButtonLink>
      </div>
    </section>
  );
}
