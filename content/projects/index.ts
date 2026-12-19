export interface CapabilityBlueprint {
  id: string;
  division: "adx-ai" | "adx-growth" | "adx-digital" | "adx-nexus" | "adx-studios";
  divisionLabel: string;
  title: string;
  summary: string;
  scopeOutline: string[];
  evidenceStatus: "Approval pending — case study framework ready";
}

/**
 * Strict blueprint mode:
 * ADXverse publishes client names, project photographs and measured outcomes
 * only after formal client permission and factual verification.
 * Until those dossiers are approved, this page documents real delivery
 * blueprints across each of the five divisions without inventing case studies.
 */
export const CAPABILITY_BLUEPRINTS: CapabilityBlueprint[] = [
  {
    id: "ai-assistant-and-lead-triage",
    division: "adx-ai",
    divisionLabel: "ADX AI",
    title: "Grounded Knowledge Assistant & Lead Intake",
    summary:
      "How ADX AI structures a website assistant anchored to approved documents, progressive lead qualification and human handoff.",
    scopeOutline: [
      "Approved knowledge inventory & review metadata",
      "Server-side retrieval & validation guardrails",
      "Consent-based lead capture & escalation route",
    ],
    evidenceStatus: "Approval pending — case study framework ready",
  },
  {
    id: "multi-division-search-architecture",
    division: "adx-growth",
    divisionLabel: "ADX Growth",
    title: "Entity-Aligned SEO, AEO & GEO Foundation",
    summary:
      "How ADX Growth separates brand, division, service, industry and regional intents into one non-cannibalising search architecture.",
    scopeOutline: [
      "Single primary keyword intent per URL",
      "Consistent NAP & JSON-LD entity graph",
      "Answer-first headings & monthly GEO prompt audits",
    ],
    evidenceStatus: "Approval pending — case study framework ready",
  },
  {
    id: "ssr-flagship-and-api-layer",
    division: "adx-digital",
    divisionLabel: "ADX Digital",
    title: "Server-Rendered Corporate Platform & APIs",
    summary:
      "How ADX Digital pairs crawlable Next.js TypeScript frontends with progressive visual enhancement and validated server endpoints.",
    scopeOutline: [
      "SSR / static public content & Core Web Vitals focus",
      "Security headers, Zod validation & rate limiting",
      "Extensible API layer ready for CRM integration",
    ],
    evidenceStatus: "Approval pending — case study framework ready",
  },
  {
    id: "corporate-signage-and-fabrication",
    division: "adx-nexus",
    divisionLabel: "ADX Nexus",
    title: "Corporate Signage & Physical Brand Execution",
    summary:
      "How ADX Nexus translates visual identity into site-verified signage, ACP cladding, CNC fabrication and coordinated installation.",
    scopeOutline: [
      "Physical site survey & mounting assessment",
      "Material, substrate & LED engineering specification",
      "Controlled manufacturing, testing & site handover",
    ],
    evidenceStatus: "Approval pending — case study framework ready",
  },
  {
    id: "commercial-spatial-design",
    division: "adx-studios",
    divisionLabel: "ADX Studios",
    title: "Commercial Interior & Spatial Planning",
    summary:
      "How ADX Studios connects zoning, lighting, materials and execution documentation for offices, showrooms and hospitality spaces.",
    scopeOutline: [
      "Brief alignment & functional circulation planning",
      "Material boards & finish direction review",
      "Coordinated drawings & execution supervision where scoped",
    ],
    evidenceStatus: "Approval pending — case study framework ready",
  },
];
