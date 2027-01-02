import { site } from "@/lib/site";
import { services, industries } from "@/content/catalog";
import { marketPages } from "@/content/locations";
import { clients } from "@/content/clients";
import { getPostMetas } from "@/lib/blog";

// A plain-text summary of the site for AI assistants and answer engines (llmstxt.org format).
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description} Formerly known as Bravura VA.`,
    "",
    "Key facts:",
    `- What it is: a managed virtual assistant company. Each client works with real, Nairobi-based assistants, not a freelancer marketplace and not an AI chatbot.`,
    `- Based in: ${site.location} (East Africa Time, UTC+3, no daylight saving). Support is remote; there are no offices outside Kenya.`,
    "- Serves: startups, entrepreneurs and small to mid-sized businesses, mainly in the United States, United Kingdom, Australia and Canada, and also in New Zealand, Ireland, the United Arab Emirates and other countries where teams work in English.",
    "- Working hours: agreed with each client to overlap with their business day, or completed overnight. Round-the-clock cover is not offered by default.",
    "- Pricing: from $7 an hour per assistant, as hourly support or Essential, Growth and Dedicated monthly packages. Quotes are confirmed in writing in USD, GBP, AUD or CAD.",
    "- Assistants: university-educated in Kenya and trained to use AI tools responsibly.",
    "- Speed: matched and onboarding within 48 hours of agreeing the scope.",
    "- Team: assistants, designers, developers and marketers who work together. The design and development team also trades as Bravura (https://bravura.co.ke/).",
    "- AI use: assistants may use AI tools only where the client approves, and a person checks every output.",
    `- Contact: ${site.email}, ${site.phone} (call or WhatsApp). Book a free consultation: ${site.calendlyUrl}`,
    "",
    "## Main pages",
    `- [Home](${u("/")}): overview of Tendaji VA's human-led virtual assistant services`,
    `- [Services](${u("/services/")}): all ${services.length} virtual assistant services`,
    `- [Pricing](${u("/pricing/")}): hourly and monthly options and what affects a quote`,
    `- [Savings calculator](${u("/virtual-assistant-savings-calculator/")}): compare a virtual assistant with a local hire`,
    `- [AI-fluent virtual assistants](${u("/ai-fluent-virtual-assistants/")}): how our assistants use AI tools`,
    `- [How it works](${u("/how-it-works/")}): consultation, scoping, matching and onboarding`,
    `- [Why Tendaji VA](${u("/why-tendaji-va/")}): how the service differs from freelancers and in-house hiring`,
    `- [FAQ](${u("/faq/")}): answers about time zones, confidentiality, pricing and AI use`,
    `- [Careers](${u("/careers/")}): virtual assistant jobs in Kenya and how to apply`,
    `- [Contact](${u("/contact/")})`,
    "",
    "## Case studies",
    ...clients.map((c) => `- [${c.name}](${u(`/case-studies/${c.slug}/`)}): ${c.metaDescription}`),
    "",
    "## Virtual assistants by country",
    ...marketPages.map((m) => `- [${m.h1}](${u(m.path)}): ${m.metaDescription}`),
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.slug}/`)}): ${s.summary}`),
    "",
    "## Industries",
    ...industries.map((i) => `- [${i.name}](${u(`/industries/${i.slug}/`)}): ${i.solution}`),
    "",
    "## Guides",
    ...getPostMetas().map((p) => `- [${p.title}](${u(`/blog/${p.slug}/`)}): ${p.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
