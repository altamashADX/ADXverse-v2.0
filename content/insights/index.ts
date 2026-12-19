export interface InsightArticle {
  slug: string;
  division: "adx-ai" | "adx-growth" | "adx-digital" | "adx-nexus" | "adx-studios" | "group";
  divisionLabel: string;
  title: string;
  question: string;
  directAnswer: string;
  keyPoints: string[];
  considerations: string[];
  dateReviewed: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "how-ai-automates-small-business",
    division: "adx-ai",
    divisionLabel: "ADX AI",
    title: "How can AI automate a small business practically?",
    question: "How can AI automate a small business?",
    directAnswer:
      "AI helps small businesses most when applied to narrow, repeatable tasks—such as answering common website questions from approved documents, structuring incoming enquiries, summarising internal updates and triggering follow-up reminders. High-value commercial decisions and quotations should still pass through human review.",
    keyPoints: [
      "Start with one measurable bottleneck such as enquiry triage or document lookup.",
      "Separate deterministic workflow rules (routing, validation) from LLM interpretation.",
      "Ground assistants strictly in approved company facts so pricing and claims stay accurate.",
    ],
    considerations: [
      "Verify data privacy, retention and opt-in consent before collecting visitor details.",
      "Measure qualified leads and resolution quality—not raw message counts.",
    ],
    dateReviewed: "2026-12",
  },
  {
    slug: "ai-automation-vs-ai-agent",
    division: "adx-ai",
    divisionLabel: "ADX AI",
    title: "What is the difference between AI automation and an AI agent?",
    question: "What is the difference between AI automation and an AI agent?",
    directAnswer:
      "Traditional or AI-assisted automation follows a fixed, predefined path from trigger to output. An AI agent can decide which authorised tools or lookups to invoke step by step to complete a goal—making permission boundaries, input validation, audit logging and human approval far more important.",
    keyPoints: [
      "MVP deployments usually start with grounded Q&A and structured lead capture.",
      "Tool-using actions (CRM writes, booking requests) should be gated server-side.",
      "Keep fallback paths to human staff clear whenever confidence is low.",
    ],
    considerations: [
      "Avoid unrestricted access to internal databases or financial records in phase one.",
    ],
    dateReviewed: "2026-12",
  },
  {
    slug: "seo-vs-aeo-vs-geo",
    division: "adx-growth",
    divisionLabel: "ADX Growth",
    title: "How do SEO, AEO and GEO work together?",
    question: "How do SEO, AEO and GEO differ—and how long does SEO take?",
    directAnswer:
      "SEO ensures search engines can crawl, index and rank relevant pages. AEO structures direct, self-contained answers for buyer questions. GEO maintains consistent, citable entity facts across the web for AI-assisted search. All three depend on original, accurate content—and meaningful results typically build over months rather than days.",
    keyPoints: [
      "Assign one primary keyword intent to each URL to avoid cannibalisation.",
      "Keep business name, address, phone and service facts identical across profiles.",
      "Publish genuine expertise and documented work rather than thin generic articles.",
    ],
    considerations: [
      "Neither special GEO schema nor llms.txt acts as a ranking shortcut in Google Search.",
    ],
    dateReviewed: "2026-12",
  },
  {
    slug: "website-vs-custom-software",
    division: "adx-digital",
    divisionLabel: "ADX Digital",
    title: "When should a business build a website vs custom software?",
    question: "When should a business build custom software?",
    directAnswer:
      "Build a server-rendered website when your primary goal is brand trust, search discoverability and enquiry capture. Invest in custom software when operational workflows—such as quoting, approvals, inventory, role-based dashboards or multi-system integrations—outgrow spreadsheets and rigid off-the-shelf tools.",
    keyPoints: [
      "Separate public SEO content from authenticated operational workspaces.",
      "Validate API feasibility and security requirements before estimating build effort.",
      "Plan maintenance, monitoring and backup practices alongside initial development.",
    ],
    considerations: [
      "Cost depends on scope, integrations, roles and data migration—not generic templates.",
    ],
    dateReviewed: "2026-12",
  },
  {
    slug: "choosing-commercial-signage",
    division: "adx-nexus",
    divisionLabel: "ADX Nexus",
    title: "What type of signage works best for a commercial building?",
    question: "What type of signage is best for a commercial building—and what affects ACP cost?",
    directAnswer:
      "The best commercial signage combines visibility, structural durability and clear wayfinding: typically ACP cladding with illuminated LED channel letters outdoors, paired with refined acrylic, metal or graphic systems indoors. ACP signage cost depends on dimensions, substrate thickness, illumination, structural framing, height and site access.",
    keyPoints: [
      "Always survey wall surfaces, electrical routing and viewing angles before quoting.",
      "Match weatherproofing and mounting hardware to exterior climate exposure.",
      "Unify exterior fascia and interior wayfinding under one brand specification.",
    ],
    considerations: [
      "Confirm local building rules, installation access and approvals before fabrication.",
    ],
    dateReviewed: "2026-12",
  },
  {
    slug: "commercial-interior-planning",
    division: "adx-studios",
    divisionLabel: "ADX Studios",
    title: "What does turnkey commercial interior execution include?",
    question: "What does turnkey interior execution include?",
    directAnswer:
      "Turnkey interior execution consolidates space planning, technical drawings, material procurement, civil and MEP coordination, carpentry, lighting, finishing and handover under one accountable project scope. Total commercial interior cost varies with floor area, bare-shell condition, services complexity and material tier.",
    keyPoints: [
      "Finalise circulation, MEP services and material samples before site mobilisation.",
      "Review physical finish boards under realistic lighting prior to bulk procurement.",
      "Align physical interiors with signage and brand identity from concept stage.",
    ],
    considerations: [
      "Request an itemised bill of quantities rather than relying on rough area multipliers.",
    ],
    dateReviewed: "2026-12",
  },
];
