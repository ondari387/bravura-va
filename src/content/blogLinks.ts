/**
 * Service, industry and location pages to recommend at the end of an article.
 * Used for articles whose text does not already link to one. Keys are blog slugs, values are [label, path].
 */
type L = [label: string, path: string];
const exec: L = ["Executive virtual assistant services", "/services/executive-virtual-assistant/"];
const admin: L = ["Administrative virtual assistant services", "/services/administrative-support/"];
const inbox: L = ["Inbox and calendar management", "/services/inbox-calendar-management/"];
const support: L = ["Customer support virtual assistants", "/services/customer-support/"];
const data: L = ["Data entry and research", "/services/data-entry-research/"];
const ops: L = ["Operations support", "/services/operations-support/"];
const kenya: L = ["Hire a virtual assistant in Kenya", "/virtual-assistant-kenya/"];
const africa: L = ["Hire virtual assistants in Africa", "/virtual-assistant-africa/"];
const usa: L = ["Virtual assistants for US businesses", "/virtual-assistant-usa/"];
const uk: L = ["Virtual assistants for UK businesses", "/virtual-assistant-uk/"];
const ai: L = ["Human + AI virtual assistants", "/human-ai-virtual-assistants/"];
const pricing: L = ["Virtual assistant pricing", "/pricing/"];
const how: L = ["How hiring with us works", "/how-it-works/"];
const small: L = ["Virtual assistants for small businesses", "/industries/small-businesses/"];
const startups: L = ["Virtual assistants for startups", "/industries/startups/"];
const security: L = ["How we protect client data", "/data-protection/"];
const about: L = ["About Tendaji VA", "/about/"];

export const blogLinks: Record<string, L[]> = {
  "ai-agents-vs-virtual-assistants": [ai, admin, inbox],
  "ai-mistakes-that-cost-small-businesses-customers": [support, ai, small],
  "ai-ready-virtual-assistant-skills": [ai, kenya, about],
  "ai-virtual-assistant-vs-human-virtual-assistant": [ai, admin, support],
  "are-cheap-virtual-assistants-worth-it": [pricing, kenya, how],
  "best-virtual-assistant-services-for-us-startups": [startups, usa, exec],
  "freelancing-vs-va-agency-kenya": [kenya, about],
  "hiring-a-virtual-assistant-in-nairobi": [kenya, admin, pricing],
  "hourly-vs-monthly-virtual-assistant-services": [pricing, admin, how],
  "how-ai-is-changing-the-virtual-assistant-role": [ai, admin, ops],
  "how-kenyan-virtual-assistants-get-paid": [kenya, about],
  "how-much-does-a-virtual-assistant-cost": [pricing, admin, exec],
  "how-to-become-a-virtual-assistant-in-kenya": [kenya, about],
  "how-to-build-a-remote-support-team": [support, ops, how],
  "how-to-choose-a-virtual-assistant-company-in-kenya": [kenya, pricing, how],
  "how-to-hire-a-virtual-assistant-in-the-usa": [usa, admin, pricing],
  "how-to-hire-your-first-virtual-assistant": [admin, small, how],
  "how-to-manage-a-kenya-based-virtual-assistant-from-the-usa": [usa, kenya, how],
  "how-virtual-assistants-can-use-ai-to-improve-productivity": [ai, admin, data],
  "human-in-the-loop-ai-for-small-businesses": [ai, small, support],
  "kenya-data-protection-act-for-foreign-clients": [security, kenya, uk],
  "kenya-vs-philippines-vs-india-virtual-assistant-outsourcing": [kenya, support, pricing],
  "kenya-vs-south-africa-vs-nigeria-virtual-assistants": [kenya, africa, pricing],
  "kenyan-virtual-assistant-cost": [kenya, pricing, admin],
  "managing-virtual-assistants-across-time-zones": [usa, uk, how],
  "questions-to-ask-a-virtual-assistant-company": [how, pricing, security],
  "remote-work-in-africa-2027": [africa, kenya],
  "skills-international-clients-want-in-kenyan-vas": [kenya, about],
  "tasks-small-business-owners-can-delegate-to-virtual-assistants": [small, admin, inbox],
  "tasks-to-automate-vs-tasks-to-delegate-to-a-human": [ai, admin, ops],
  "tasks-to-delegate-in-2027": [admin, inbox, data],
  "using-ai-safely-with-a-virtual-assistant": [ai, security, admin],
  "virtual-assistant-agencies-hiring-worldwide-spot-scams": [about, how],
  "virtual-assistant-agency-vs-freelancer": [how, pricing, admin],
  "virtual-assistant-agency-vs-upwork-freelancer-kenya": [kenya, how, pricing],
  "virtual-assistant-companies-in-kenya-service-models": [kenya, how, pricing],
  "virtual-assistant-onboarding-checklist": [how, admin, ops],
  "virtual-assistant-security-checklist": [security, admin, exec],
  "virtual-assistant-trends-2027": [ai, admin, africa],
  "virtual-assistant-vs-full-time-employee": [small, pricing, admin],
  "what-to-look-for-in-an-international-virtual-assistant-agency": [how, security, kenya],
  "why-east-africa-is-the-smart-choice-for-outsourcing": [africa, kenya, support],
  "why-virtual-assistant-jobs-in-east-africa-are-booming": [africa, kenya, about],
  "will-ai-replace-virtual-assistants": [ai, support, admin],
};
