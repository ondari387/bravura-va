/**
 * GENUINE TESTIMONIALS ONLY.
 * The reviews below are real Google reviews of Bravura, our design and development company, copied word for word
 * (checked 17 November 2026). They are always labelled as reviews of Bravura.
 * Add Tendaji VA client testimonials at the top, in the client's own words, with their written permission:
 *   { name: "Client Name", position: "Founder", company: "Company Ltd", country: "Kenya", quote: "...", verified: true },
 * Do not add invented names, quotes or ratings. Review/rating schema is never generated from this list.
 */
export type Testimonial = {
  name: string; position?: string; company?: string; country?: string; quote: string;
  photo?: string; videoUrl?: string; rating?: 1 | 2 | 3 | 4 | 5; verified: boolean; service?: string;
  /** Where the review was left, when it isn't a direct client testimonial. */
  source?: { label: string; url: string };
};

const bravuraGoogle = { label: "Google review of Bravura, our design and development company", url: "https://www.google.com/maps?cid=8385781448509424175" };

export const testimonials: Testimonial[] = [
  { name: "Tracy Kimathi", position: "Website design", quote: "Bravura did a great job on our website. The design was clean, professional, and easy to use. They listened to our ideas and understood what we wanted. We are happy with the final result and would recommend their services.", rating: 5, verified: true, source: bravuraGoogle },
  { name: "Teddy Haggai", position: "Google Ads", quote: "Bravura helped us set up our Google Ads campaigns. They explained everything clearly and made the whole process easy for us.", rating: 5, verified: true, source: bravuraGoogle },
  { name: "Raquel Rian", position: "Digital marketing", quote: "The team at Bravura was helpful in improving our online presence. They explained their work clearly and kept us informed throughout the process. We appreciate their support and attention to detail. I would recommend them to businesses looking to improve their digital marketing.", rating: 5, verified: true, source: bravuraGoogle },
  { name: "np Graphy", position: "Website redesign", quote: "Our old website was outdated and needed a fresh look. Bravura redesigned it, and we are very happy with how it turned out.", rating: 5, verified: true, source: bravuraGoogle },
  { name: "Favour Njeri", position: "Design", quote: "Good service, great designs, and clear communication. I would happily work with Bravura again.", rating: 5, verified: true, source: bravuraGoogle },
  { name: "Stellar", position: "Website design", quote: "Bravura did a great job designing our website. It looks clean, professional and is easy to use. They also listened to what we wanted.", rating: 5, verified: true, source: bravuraGoogle },
  { name: "Fredrick Korir", position: "Creative services", quote: "Great experience working with Bravura. They are reliable, creative, and easy to work with. Highly recommended.", rating: 5, verified: true, source: bravuraGoogle },
];

export const publishedTestimonials = testimonials.filter((t) => t.verified);
