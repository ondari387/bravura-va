export const site = {
  name: "Tendaji VA",
  legalName: "Tendaji VA",
  // Other names people may search for. Bravura VA is the previous brand name, kept so search engines connect the two.
  alternateNames: ["Tendaji Virtual Assistants", "Tendaji Virtual Assistant Services", "Bravura VA"],
  tagline: "The home of reliable, human-led virtual assistants.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://tendaji-va.co.ke").replace(/\/$/, ""),
  description:
    "Tendaji VA is a virtual assistant company in Nairobi, Kenya, providing human-led remote support to startups and small businesses in the USA, UK, Australia, Canada, New Zealand, Ireland, the UAE and worldwide.",
  phone: "+254 714 089 042",
  phoneHref: "tel:+254714089042",
  email: "va@tendaji-va.co.ke",
  emailHref: "mailto:va@tendaji-va.co.ke",
  whatsapp: "https://wa.me/254714089042",
  whatsappWithText: (text: string) => `https://wa.me/254714089042?text=${encodeURIComponent(text)}`,
  location: "Nairobi, Kenya",
  // Set NEXT_PUBLIC_CALENDLY_URL in .env when the real booking link is available.
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/va-bravura/30min",
  // EDIT: add real profile URLs. Empty links are hidden automatically.
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    x: "",
    youtube: "",
  },
  ogImage: "/images/brand/og-image.png",
};

export const absoluteUrl = (path = "/") => {
  const p = path.startsWith("/") ? path : `/${path}`;
  const withSlash = p.endsWith("/") || p.includes("#") || p.includes("?") ? p : `${p}/`;
  return `${site.url}${withSlash}`;
};
