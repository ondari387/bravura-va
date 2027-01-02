import { site } from "@/lib/site";

/** Set to false when you stop hiring: the "We're hiring" sections disappear and the Careers page says applications are closed. */
export const hiring = true;

const subject = "Virtual Assistant application: [your full name]";
const body = [
  "Hello Tendaji VA,", "",
  "I'd like to apply to be a virtual assistant.", "",
  "Full name:", "Phone / WhatsApp:", "Town or city:", "Degree and university:",
  "Work I'm best at:", "Tools I use well (including AI tools):", "Hours I can work each week:", "When I can start:", "",
  "Why I'd be a good virtual assistant:", "", "",
  "My CV is attached.",
].join("\r\n");

/** Opens the visitor's email app with the address, subject and questions filled in. */
export const applyHref = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
