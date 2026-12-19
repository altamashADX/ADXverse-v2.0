import { ADXVERSE, SITE_URL } from "@/lib/site";
import { DIVISIONS } from "@/content/divisions";

export const dynamic = "force-static";

export function GET() {
  const divisionLines = DIVISIONS.map(
    (d) => `- ${d.name}: ${SITE_URL}/businesses/${d.slug} — ${d.shortTagline}`,
  ).join("\n");

  const body = `# ADXverse

> ADXverse is a technology, creativity and engineering group.

Official website: ${SITE_URL}/

## About
${SITE_URL}/about
ADXverse brings together five equal-priority business divisions to work across technology, creativity, business growth and physical engineering.

## Business divisions
${divisionLines}

## Industries
${SITE_URL}/industries

## Projects & delivery blueprints
${SITE_URL}/projects

## Insights
${SITE_URL}/insights

## Kolkata presence
${SITE_URL}/locations/kolkata

## Contact
${SITE_URL}/contact
- Address: ${ADXVERSE.contact.address.full}
- Telephone & WhatsApp: ${ADXVERSE.contact.phoneDisplay}
- Email: ${ADXVERSE.contact.publicEmail}
- Direct email: ${ADXVERSE.contact.directEmail}

## Geographic focus
Kolkata, West Bengal, Eastern India, and India.

## Important information
Service availability, project examples, commercial terms and company credentials should be verified on the relevant pages or confirmed directly with the ADXverse team.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
