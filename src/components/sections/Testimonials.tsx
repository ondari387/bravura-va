import { googleReviewsUrl, publishedTestimonials, type Testimonial } from "@/content/testimonials";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

function Person({ t, light }: { t: Testimonial; light?: boolean }) {
  return (
    <figcaption className="mt-5">
      <span className={`block font-heading font-extrabold ${light ? "text-white" : "text-ink"}`}>{t.name}</span>
      <span className={`text-sm ${light ? "text-white/75" : "text-ink-muted"}`}>{t.role}</span>
    </figcaption>
  );
}

/** One lead quote beside a short ruled list. `all` shows every review (testimonials page). */
export function Testimonials({ tone = "white", all = false }: { tone?: "white" | "off" | "pale"; all?: boolean }) {
  const [lead, ...others] = publishedTestimonials;
  if (!lead) return null;
  const rest = all ? others : others.slice(0, 3);
  return (
    <Section tone={tone}>
      <h2 className="h-section max-w-2xl">What It&apos;s Like to Work With Us</h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <figure className="flex flex-col justify-between self-start rounded-5xl bg-teal p-8 text-white sm:p-12 lg:sticky lg:top-28">
          <blockquote className="font-heading text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">&ldquo;{lead.quote}&rdquo;</blockquote>
          <div className="mt-4"><Person t={lead} light /></div>
        </figure>
        <ul className="divide-y divide-teal/10 border-y border-teal/10">
          {rest.map((t) => (
            <li key={t.name}>
              <figure className="py-7">
                <blockquote className="text-lg leading-relaxed text-ink sm:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
                <Person t={t} />
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-ink-muted">
        <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" className="h-4 w-4 fill-orange text-orange" />)}</span>
        <span>Excerpts from Google reviews of our design and development team, listed there as Bravura. <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal underline underline-offset-2">Read them on Google</a></span>
      </p>
    </Section>
  );
}
