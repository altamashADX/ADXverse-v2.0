export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  relevantDivisions: ("adx-ai" | "adx-growth" | "adx-digital" | "adx-nexus" | "adx-studios")[];
  commonNeeds: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "corporate-offices",
    name: "Corporate Offices & Enterprises",
    summary:
      "Unifying workspace architecture, signage, digital systems and internal workflow automation for headquarters and multi-site offices.",
    relevantDivisions: ["adx-studios", "adx-nexus", "adx-digital", "adx-ai"],
    commonNeeds: [
      "Commercial interior planning & reception identity",
      "Wayfinding, corporate signage & environmental graphics",
      "Corporate websites & internal web platforms",
      "AI-assisted enquiry routing & knowledge retrieval",
    ],
  },
  {
    id: "retail-showrooms",
    name: "Retail & Commercial Showrooms",
    summary:
      "Connecting store environments, facade visibility, brand communication and digital discovery to convert footfall and online searches.",
    relevantDivisions: ["adx-nexus", "adx-studios", "adx-growth", "adx-digital"],
    commonNeeds: [
      "Storefront signage, LED branding & ACP cladding",
      "Spatial layout & display environment design",
      "Local SEO & Google Business Profile visibility",
      "Enquiry-ready landing pages & WhatsApp funnels",
    ],
  },
  {
    id: "hospitality",
    name: "Hospitality & Food Businesses",
    summary:
      "Creating memorable physical atmospheres backed by clear exterior identity, search visibility and streamlined guest communication.",
    relevantDivisions: ["adx-studios", "adx-nexus", "adx-growth", "adx-ai"],
    commonNeeds: [
      "Hospitality interior & lighting direction",
      "Exterior fascia, wayfinding & menu graphics",
      "Brand identity & local search discovery",
      "Automated enquiry & reservation guidance",
    ],
  },
  {
    id: "institutions-healthcare",
    name: "Institutions, Education & Healthcare",
    summary:
      "Prioritising accessible wayfinding, trustworthy digital communication and structured enquiry workflows for high-trust organisations.",
    relevantDivisions: ["adx-nexus", "adx-digital", "adx-growth", "adx-ai"],
    commonNeeds: [
      "Campus wayfinding & directory signage systems",
      "Clear, mobile-first informational websites",
      "Content & local search visibility",
      "Grounded visitor-assistance chatbots",
    ],
  },
  {
    id: "msmes-manufacturing",
    name: "MSMEs, Manufacturing & B2B",
    summary:
      "Helping growing Eastern India and pan-India businesses modernise digital presence, automate repetitive workflows and strengthen brand credibility.",
    relevantDivisions: ["adx-ai", "adx-digital", "adx-growth", "adx-nexus"],
    commonNeeds: [
      "Lead qualification & quotation workflow support",
      "Custom software & API/CRM integrations",
      "B2B brand positioning & search visibility",
      "Factory, office & trade-exhibition signage",
    ],
  },
  {
    id: "real-estate-architecture",
    name: "Real Estate, Developers & Contractors",
    summary:
      "Supporting developments from project identity and digital presentation through site signage, experience centres and interior coordination.",
    relevantDivisions: ["adx-nexus", "adx-studios", "adx-growth", "adx-digital"],
    commonNeeds: [
      "Project identity, brochures & digital showcases",
      "Site hoarding, wayfinding & fabricated landmarks",
      "Experience-centre interior planning",
      "Enquiry capture & project-discovery assistants",
    ],
  },
];
