import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { services } from "@/content/catalog";
import { industryContent } from "@/content/industries";
import { locationPages } from "@/content/locations";
import { clients, checked } from "@/content/clients";
import { getPostMetas } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Date the site's core content last changed. Bump it when pages change materially,
  // so search engines can trust lastmod instead of seeing a new date on every deploy.
  const now = "2026-12-04";
  const headingsUpdated = "2027-01-02"; // service, industry and the pages listed below
  const updatedCore: string[] = ["/", "/pricing/", "/about/", "/why-tendaji-va/", "/how-it-works/", "/faq/", "/case-studies/", "/testimonials/", "/ai-fluent-virtual-assistants/", "/virtual-assistant-savings-calculator/", "/our-impact/", "/careers/"];
  const core = [
    ["/", 1], ["/services/", 0.9], ["/industries/", 0.8], ["/how-it-works/", 0.8], ["/why-tendaji-va/", 0.7],
    ["/pricing/", 0.8], ["/case-studies/", 0.6], ["/testimonials/", 0.5], ["/human-ai-virtual-assistants/", 0.7],
    ["/blog/", 0.7], ["/faq/", 0.6], ["/contact/", 0.8], ["/book-a-call/", 0.8], ["/about/", 0.7], ["/virtual-assistants/", 0.7],
    ["/ai-fluent-virtual-assistants/", 0.8], ["/virtual-assistant-savings-calculator/", 0.8], ["/our-impact/", 0.5], ["/careers/", 0.6],
    ["/privacy-policy/", 0.2], ["/terms-of-service/", 0.2], ["/cookie-policy/", 0.2], ["/data-protection/", 0.3],
  ] as const;
  return [
    ...core.map(([p, priority]) => ({ url: absoluteUrl(p), lastModified: updatedCore.includes(p) ? headingsUpdated : now, priority })),
    ...clients.map((c) => ({ url: absoluteUrl(`/case-studies/${c.slug}/`), lastModified: checked, priority: 0.7 })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}/`), lastModified: headingsUpdated, priority: 0.8 })),
    ...industryContent.map((i) => ({ url: absoluteUrl(`/industries/${i.slug}/`), lastModified: headingsUpdated, priority: 0.7 })),
    ...locationPages.map((c) => ({ url: absoluteUrl(c.path), lastModified: headingsUpdated, priority: c.currency ? 0.9 : 0.6 })),
    ...getPostMetas().map((p) => ({ url: absoluteUrl(`/blog/${p.slug}/`), lastModified: p.updated || p.date, priority: 0.6 })),
  ];
}
