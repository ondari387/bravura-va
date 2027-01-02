import type { IconName } from "@/components/ui/Icon";

/**
 * COMPANY STATS
 * Anything with `value: null` is hidden everywhere on the site. Fill in the real number and it appears.
 * Only publish figures you can back up: advertising rules in the US, UK, Australia and Kenya require evidence for them.
 */
export type Stat = { id: string; value: string | null; label: string; text: string; icon: IconName };

export const stats: Stat[] = [
  { id: "businesses", value: "30+", label: "Businesses supported", text: "Brands our team has worked with, including through Bravura, our design and development company.", icon: "building" },
  { id: "countries", value: "8", label: "Countries we serve", text: "The USA, UK, Canada, Australia, New Zealand, Ireland, the UAE and Kenya.", icon: "globe" },
  { id: "rating", value: "5.0", label: "Average Google rating", text: "From 7 Google reviews of Bravura, our design and development company (checked November 2026).", icon: "star" },
  { id: "match", value: "48h", label: "To match and onboard", text: "Your assistant is matched and onboarding starts within 48 hours of agreeing your scope.", icon: "zap" },
  // Supplied by the owner, 2 January 2027 ("close to 15").
  { id: "specialists", value: "~15", label: "Specialists on our team", text: "University-educated professionals in Kenya.", icon: "users" },
  // FILL IN: share of clients who said they were satisfied when surveyed, e.g. "96%". Keep the survey.
  { id: "satisfaction", value: null, label: "Client satisfaction", text: "From our client survey.", icon: "smile" },
  // Supplied by the owner, 2 January 2027 ("about 15 hours"). Keep the time logs that support it.
  { id: "hours", value: "~15", label: "Hours saved per client, per week", text: "Our average, in work our team takes off a client's plate.", icon: "clock" },
];

export const publishedStats = stats.filter((s) => s.value !== null);
