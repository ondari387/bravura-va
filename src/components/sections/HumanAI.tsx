import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";

const followUp = [
  "Checks the tracking and sees the parcel is stuck at the depot",
  "Calls the courier and gets it moved to Friday's van",
  "Rewrites the reply with the real delivery date",
  "Confirms on Saturday that it arrived",
];

/** Shows one example message from start to finish: what the AI drafts, then what a person does about it. */
export function HumanAI({ cta = true }: { cta?: boolean }) {
  return (
    <Section tone="pale">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="h-section">{cta ? "AI Can Draft the Email. We Make Sure the Customer Gets Help." : "What Happens After the AI Draft"}</h2>
          <p className="lead mt-5">Our assistants use AI for the quick part. Then they do the part that matters to your customer: checking, deciding and following up until it&apos;s sorted.</p>
          {cta && <ButtonLink href="/ai-fluent-virtual-assistants/" variant="dark" className="mt-8" arrow>Meet Our AI-Fluent VAs</ButtonLink>}
        </div>

        <figure className="rounded-5xl bg-white p-5 shadow-card sm:p-8">
          <figcaption className="text-sm font-semibold text-ink-muted">Example: a customer email to an online store</figcaption>
          <div className="mt-5 max-w-md rounded-3xl rounded-tl-md bg-offwhite p-5">
            <p className="text-sm font-bold text-ink">Customer</p>
            <p className="mt-1 leading-relaxed">My order still hasn&apos;t arrived and it&apos;s a gift for Saturday. Can you help?</p>
          </div>
          <div className="ml-auto mt-4 max-w-md rounded-3xl rounded-tr-md border-2 border-dashed border-aqua p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-ink"><Icon name="bot" className="h-4 w-4" />AI draft</p>
            <p className="mt-1 leading-relaxed text-ink-muted">Sorry for the delay. Your order is on its way. Please allow 3 to 5 working days.</p>
          </div>
          <div className="mt-4 rounded-3xl bg-teal p-6 text-white">
            <p className="flex items-center gap-2 font-heading text-lg font-extrabold text-white"><Icon name="userCheck" className="h-5 w-5 text-orange" />Your assistant</p>
            <ol className="mt-4 space-y-3">
              {followUp.map((f) => <li key={f} className="flex gap-3 leading-relaxed"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-aqua" />{f}</li>)}
            </ol>
          </div>
        </figure>
      </div>
    </Section>
  );
}
