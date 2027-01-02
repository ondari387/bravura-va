import { Section } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";

const reasons: { title: string; text: string; icon: IconName }[] = [
  { title: "Educated and assessed", text: "University-educated in Kenya. We check skills and written English before we match anyone with you.", icon: "graduation" },
  { title: "Managed, not just introduced", text: "We handle matching, onboarding and regular check-ins, and we stay involved after your first week.", icon: "handshake" },
  { title: "Quick with AI, careful with facts", text: "Assistants use AI tools you approve to work faster, and a person checks everything before it goes out.", icon: "bot" },
  { title: "Part of your team", text: "They work in your tools, during hours you agree, with confidentiality set out in writing.", icon: "users" },
];

export function Reasons() {
  return (
    <Section tone="white">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="h-section">Why Businesses Choose Tendaji VA</h2>
          <p className="lead mt-5">You get a person who fits your work, and a team behind them that makes sure it goes well.</p>
          <ButtonLink href="/why-tendaji-va/" variant="dark" className="mt-8" arrow>What Makes Us Different</ButtonLink>
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="border-t-2 border-teal pt-6">
              <Icon name={r.icon} className="h-9 w-9 text-teal" strokeWidth={1.5} />
              <h3 className="mt-5 text-xl font-extrabold">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
