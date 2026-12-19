export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.adxverse.com"
).replace(/\/+$/, "");

function normalizeHttpsUrl(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
}

export const ADXVERSE = {
  name: "ADXverse",
  tagline: "Technology, Creativity & Engineering Group",
  siteUrl: SITE_URL,
  organizationId: `${SITE_URL}/#organization`,
  websiteId: `${SITE_URL}/#website`,
  inLanguage: "en-IN",
  description:
    "ADXverse brings technology, creativity and engineering together to build intelligent systems, digital experiences and real-world business solutions.",
  primaryGeography: "Kolkata, West Bengal",
  expansionGeography: "Eastern India and India",
  contact: {
    phoneRaw: "9330388612",
    phoneDisplay: "+91 93303 88612",
    phoneHref: "tel:+919330388612",
    whatsappNumber: "919330388612",
    whatsappHref:
      "https://wa.me/919330388612?text=Hello%20ADXverse%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    publicEmail: "contact@adxverse.com",
    publicEmailHref: "mailto:contact@adxverse.com",
    directEmail: "altamash@adxverse.com",
    directEmailHref: "mailto:altamash@adxverse.com",
    address: {
      streetAddress: "170/1 AJC Bose Road",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700014",
      addressCountry: "IN",
      countryName: "India",
      full: "170/1 AJC Bose Road, Kolkata 700014, West Bengal, India",
      mapSearchUrl:
        "https://www.google.com/maps/search/?api=1&query=170%2F1%20AJC%20Bose%20Road%2C%20Kolkata%20700014",
    },
  },
  // Verified social URLs are populated solely via environment configuration.
  social: {
    linkedin: normalizeHttpsUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: normalizeHttpsUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    youtube: normalizeHttpsUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    gbp: normalizeHttpsUrl(process.env.NEXT_PUBLIC_GBP_URL),
  },
} as const;

export function getVerifiedSameAs(): string[] {
  return [
    ADXVERSE.social.linkedin,
    ADXVERSE.social.instagram,
    ADXVERSE.social.youtube,
  ].filter((url): url is string => Boolean(url));
}

export const DISCOVERY_SOURCES = [
  "Google Search",
  "Google Maps",
  "ChatGPT or another AI assistant",
  "Social media",
  "YouTube",
  "Referral",
  "Existing relationship",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Prefer to discuss",
  "Exploratory / advisory scope",
  "Single-division project",
  "Multi-division programme",
] as const;

export const TIMELINE_OPTIONS = [
  "Flexible / exploring",
  "Immediate (within 30 days)",
  "Next 1–3 months",
  "Next 3–6 months",
] as const;
