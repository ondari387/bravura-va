/**
 * CLIENTS AND CASE STUDIES
 * The work below was delivered by our team, including Bravura, our design and development company.
 * Every number is countable: published pages, articles and features on the client's own website, checked on `checked`.
 *
 * `hoursSaved` is the owner's weekly estimate for each client (2 January 2027). Replace it with the client's own
 * figure when you have one, or set it to null to hide it.
 */
export const checked = "2027-01-02";

export type ClientCase = {
  slug: string; name: string; url: string; logo: string; logoW: number; logoH: number;
  /** Set when the logo is only a symbol, so the company name is written beside it. */
  mark?: string;
  industry: string; location: string; group?: boolean;
  title: string; metaTitle: string; metaDescription: string; summary: string;
  numbers: { value: string; label: string }[];
  hoursSaved: string | null;
  problem: string[]; solution: { title: string; text: string }[];
  outcome: string[]; offPlate: string[];
  services: string[]; industries: string[];
};

export const clients: ClientCase[] = [
  {
    slug: "cleantique-solutions", name: "Cleantique Solutions", url: "https://www.cleantique.co.ke/",
    logo: "/images/clients/cleantique-solutions.png", logoW: 640, logoH: 365,
    industry: "Cleaning, pest control and moving", location: "Nairobi, Kenya",
    title: "How Cleantique Solutions Handed Over Its Website, Content and Enquiry Flow",
    metaTitle: "Cleantique Case Study: Website & Content Support",
    metaDescription: "How our team took website, content, local SEO and enquiry admin off Cleantique's plate: 19 service pages, 16 area pages and 44 published guides.",
    summary: "A Nairobi cleaning, fumigation and moving company with four kinds of service, and four kinds of customer to reach online.",
    numbers: [{ value: "19", label: "service pages" }, { value: "16", label: "area pages" }, { value: "44", label: "published guides" }],
    hoursSaved: "~15 hrs",
    problem: [
      "Cleantique sells cleaning, fumigation, moving and transport. Each one has different customers, different questions and different search terms, from bed bug control to office relocation.",
      "People only let a cleaning or pest control company into their home once they trust it. That trust has to be built online first, which means clear pages, helpful answers and quick replies. All of that is steady weekly work that competes with running crews.",
    ],
    solution: [
      { title: "Brand and website", text: "We designed the identity and built a fast website with a page for every service, so each customer lands on the answer they searched for." },
      { title: "Local content, every month", text: "We write and publish practical guides and neighbourhood pages covering areas such as Westlands, Karen and Syokimau." },
      { title: "An organised enquiry flow", text: "Quote requests go through one form, with branded emails to the customer and the team, alongside WhatsApp and click-to-call." },
      { title: "Social media", text: "A reusable post template covers price lists, offers, pest facts and hiring posts." },
    ],
    outcome: ["Every service and sub-service now has its own page to rank and convert", "Customers in 16 named areas see content written for them", "Quote requests arrive in one organised format"],
    offPlate: ["Writing and publishing articles", "Updating prices and service pages", "Designing social posts", "Setting up enquiry emails", "Search optimisation"],
    services: ["wordpress-virtual-assistant", "content-writing", "social-media-management"], industries: ["home-services"],
  },
  {
    slug: "aunty-nyumbani", name: "Aunty Nyumbani", url: "https://www.auntynyumbani.co.ke/",
    logo: "/images/clients/aunty-nyumbani.png", logoW: 640, logoH: 227,
    industry: "Childcare marketplace", location: "Kenya",
    title: "How Aunty Nyumbani Launched a Two-Sided Marketplace With a Remote Team",
    metaTitle: "Aunty Nyumbani Case Study: Marketplace Launch Support",
    metaDescription: "How our remote team supports Aunty Nyumbani, a Kenyan childcare marketplace: brand, platform, M-Pesa payments and 147 guides.",
    summary: "A start-up connecting Kenyan families with nannies, house helps and caregivers, built and run with remote support from day one.",
    numbers: [{ value: "78", label: "areas covered" }, { value: "147", label: "published guides" }, { value: "200+", label: "aunties joined" }],
    hoursSaved: "~15 hrs",
    problem: [
      "Kenyan families usually find nannies and house helps through friends or bureaus, and good aunties have few ways to show their experience.",
      "A marketplace has to win both sides at once. For a start-up that means building a platform, explaining it to two audiences, taking payments, answering questions and publishing content, all before there is a team to do it.",
    ],
    solution: [
      { title: "Brand and platform", text: "We created the brand and built a mobile-first website where families search by area and aunties build their own profiles." },
      { title: "Payments and admin", text: "M-Pesa payments and an admin area let the founders run the business from one place." },
      { title: "User follow-up", text: "We set up the reminders and follow-up messages that help families and aunties finish what they started." },
      { title: "Guides for both sides", text: "We write and publish guides on hiring, pay and interviews for families, and on finding work for aunties." },
    ],
    outcome: ["More than 200 aunties and 40 families had joined by early January 2027, according to the platform's own counter", "Families can search 78 areas", "The platform went live in November 2026 and we still design, build and maintain it"],
    offPlate: ["Platform updates and testing", "Writing and publishing guides", "Launch campaign design", "Follow-up message set-up", "Payment and listing admin set-up"],
    services: ["operations-support", "content-writing", "graphic-design"], industries: ["startups"],
  },
  {
    slug: "bravura", name: "Bravura", url: "https://bravura.co.ke/", group: true,
    logo: "/images/clients/bravura.png", logoW: 628, logoH: 123,
    industry: "Design and digital agency", location: "Nairobi, Kenya",
    title: "How Bravura Runs Its Agency Back Office With the Same Team",
    metaTitle: "Bravura Case Study: Back-Office Support for an Agency",
    metaDescription: "Bravura is part of the Tendaji VA group. See how one shared team handles its content, portfolio, enquiries and website: 98 articles and counting.",
    summary: "Our own design and development company, supported by the same people who support our clients.",
    numbers: [{ value: "98", label: "published articles" }, { value: "30+", label: "brands supported" }, { value: "5.0", label: "Google rating, 7 reviews" }],
    hoursSaved: "~15 hrs",
    problem: [
      "Agencies look after their clients' marketing first and their own last. Case studies go unwritten, the blog goes quiet and enquiries wait while the team meets deadlines.",
      "Bravura needed its own content, portfolio and enquiry admin to keep moving without pulling designers and developers off client work.",
    ],
    solution: [
      { title: "A steady publishing rhythm", text: "Topics are researched, planned in a backlog and published with images, sources and internal links." },
      { title: "Portfolio admin", text: "Finished projects are written up and organised by client, service and industry." },
      { title: "Enquiry handling", text: "Website enquiries are saved, emailed to the team and followed up through one process." },
      { title: "Website upkeep", text: "Redirects, link checks and page updates are handled as routine admin." },
    ],
    outcome: ["98 articles published and organised by topic", "Publishing and portfolio admin follow a set process instead of waiting for a quiet week", "The same team, tools and checklists are now available to Tendaji VA clients"],
    offPlate: ["Blog research and publishing", "Portfolio write-ups", "Enquiry admin", "Website maintenance", "Image preparation"],
    services: ["content-writing", "project-management-support", "administrative-support"], industries: ["marketing-agencies"],
  },
  {
    slug: "crewserve", name: "Crewserve Limited", url: "https://crewserve.co.ke/",
    mark: "Crewserve", logo: "/images/clients/crewserve.png", logoW: 335, logoH: 378,
    industry: "Cleaning, fumigation and HR outsourcing", location: "Mombasa, Kenya",
    title: "How Crewserve Got a New Website, an Online Jobs Board and 70 Articles",
    metaTitle: "Crewserve Case Study: Website, Hiring & Content Support",
    metaDescription: "How our team gave Mombasa's Crewserve a new website, an online jobs board with applications, and 70 published articles.",
    summary: "A Mombasa company that cleans buildings and outsources staff, and needed one website to explain both.",
    numbers: [{ value: "70", label: "published articles" }, { value: "5", label: "service pages" }, { value: "1", label: "online jobs board" }],
    hoursSaved: "~15 hrs",
    problem: [
      "Crewserve serves two very different buyers: property owners who need cleaning and fumigation, and employers who need staff, HR policies and HR audits.",
      "It also hires regularly. Without an online process, job applications can arrive in several places, and someone has to sort them by hand.",
    ],
    solution: [
      { title: "One clear website", text: "We rebuilt the site around five services, with old links redirected so nothing was lost." },
      { title: "Hiring admin, online", text: "A live jobs board with job pages and online applications, managed from a simple dashboard." },
      { title: "Helpful articles", text: "We write and publish guides on office cleaning, fumigation, outsourcing and HR compliance." },
      { title: "Faster first contact", text: "Calls to action open WhatsApp, and the contact form goes straight to the team's inbox." },
    ],
    outcome: ["Both sides of the business are explained on one site", "Applicants apply online in one place", "70 articles answer the questions buyers ask before they call"],
    offPlate: ["Posting jobs and collecting applications", "Writing and publishing articles", "Website updates", "Contact form set-up", "Search optimisation"],
    services: ["recruitment-virtual-assistant", "content-writing", "wordpress-virtual-assistant"], industries: ["home-services", "recruitment-staffing"],
  },
  {
    slug: "upholuxe-cleaners", name: "Upholuxe Cleaners", url: "https://www.upholuxecleaners.co.ke/",
    logo: "/images/clients/upholuxe-cleaners.png", logoW: 549, logoH: 256,
    industry: "Upholstery and home cleaning", location: "Nairobi, Kenya",
    title: "How Upholuxe Cleaners Moved Booking Online and Published 143 Guides",
    metaTitle: "Upholuxe Case Study: Online Booking & Content Support",
    metaDescription: "How our team set up online booking, clear pricing and 143 free guides for Upholuxe Cleaners in Nairobi, so customers can book at any hour.",
    summary: "A Westlands cleaning company that wanted customers to see a price and book without waiting for a call back.",
    numbers: [{ value: "143", label: "free guides" }, { value: "24/7", label: "online booking" }, { value: "4", label: "fixed-price packages" }],
    hoursSaved: "~15 hrs",
    problem: [
      "Sofa, mattress and house cleaning customers ask the same things first: how much, how long and when can you come? Answering each one by phone takes hours that a small team needs for cleaning.",
      "Prices also change by item, size and material, which makes quoting slow when it lives in someone's head.",
    ],
    solution: [
      { title: "Online booking", text: "Customers choose a service and book at any hour. Bookings land in one admin area." },
      { title: "Prices people can see", text: "Indicative prices, a fumigation calculator and four fixed-price packages answer the first question before it's asked." },
      { title: "Guides and area pages", text: "We write and publish cleaning and pest guides plus pages for the neighbourhoods they serve." },
      { title: "Clear customer messages", text: "Booking emails and WhatsApp messages were rewritten to be short, friendly and consistent." },
    ],
    outcome: ["Customers can book without a phone call, 24 hours a day", "Pricing questions are answered on the page", "143 guides give customers, and search engines, a reason to visit"],
    offPlate: ["Answering routine price questions", "Collecting booking details", "Writing and publishing guides", "Updating prices", "Photo preparation"],
    services: ["customer-support", "content-writing", "administrative-support"], industries: ["home-services"],
  },
];

export const clientBySlug = (slug: string) => clients.find((c) => c.slug === slug);
