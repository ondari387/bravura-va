/**
 * GENUINE TESTIMONIALS ONLY.
 * These are exact excerpts from real Google reviews of our design and development team, which is listed on Google
 * as Bravura (checked 17 November 2026). Words are never changed: a cut in the middle is marked with "…".
 * Add Tendaji VA client testimonials at the top, in the client's own words, with their written permission:
 *   { name: "Client Name", role: "Founder, Company Ltd", quote: "...", source: "client" },
 * Do not add invented names, quotes or ratings. Review/rating schema is never generated from this list.
 */
export type Testimonial = { name: string; role: string; quote: string; source: "google" | "client"; rating?: 1 | 2 | 3 | 4 | 5 };

export const googleReviewsUrl = "https://www.google.com/maps?cid=8385781448509424175";

export const testimonials: Testimonial[] = [
  { name: "Raquel Rian", role: "Digital marketing client", quote: "They explained their work clearly and kept us informed throughout the process. We appreciate their support and attention to detail.", source: "google", rating: 5 },
  { name: "Tracy Kimathi", role: "Website design client", quote: "The design was clean, professional, and easy to use. They listened to our ideas and understood what we wanted.", source: "google", rating: 5 },
  { name: "Fredrick Korir", role: "Creative services client", quote: "They are reliable, creative, and easy to work with. Highly recommended.", source: "google", rating: 5 },
  { name: "Teddy Haggai", role: "Google Ads client", quote: "They explained everything clearly and made the whole process easy for us.", source: "google", rating: 5 },
  { name: "np Graphy", role: "Website redesign client", quote: "Our old website was outdated and needed a fresh look… we are very happy with how it turned out.", source: "google", rating: 5 },
  { name: "Stellar", role: "Website design client", quote: "It looks clean, professional and is easy to use. They also listened to what we wanted.", source: "google", rating: 5 },
  { name: "Favour Njeri", role: "Design client", quote: "Good service, great designs, and clear communication.", source: "google", rating: 5 },
];

export const publishedTestimonials = testimonials;
