import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation/enquiry";
import { checkRateLimit, getClientKey } from "@/lib/bot/rate-limit";
import { ADXVERSE } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const clientKey = `enquiry:${getClientKey(req.headers)}`;
  const rate = checkRateLimit(clientKey, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions briefly. Please wait a minute and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  // Honeypot triggered — pretend success silently without storing
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ ok: true, referenceId: "ADX-OK" });
  }

  const referenceId = `ADX-${Date.now().toString(36).toUpperCase()}`;

  const payload = {
    referenceId,
    receivedAt: new Date().toISOString(),
    name: data.name,
    company: data.company || undefined,
    email: data.email || undefined,
    phone: data.phone || undefined,
    division: data.division,
    service: data.service || undefined,
    location: data.location || undefined,
    budget: data.budget || undefined,
    timeline: data.timeline || undefined,
    requirement: data.requirement,
    source: data.source || undefined,
    sourcePage: data.sourcePage || undefined,
    channel: data.channel,
    utm: {
      source: data.utmSource || undefined,
      medium: data.utmMedium || undefined,
      campaign: data.utmCampaign || undefined,
    },
    consent: true,
    notifyTo: ADXVERSE.contact.publicEmail,
  };

  let forwarded = false;
  const webhookUrl = process.env.ADX_LEAD_WEBHOOK_URL?.trim();
  if (webhookUrl && webhookUrl.startsWith("https://")) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      forwarded = res.ok;
    } catch {
      forwarded = false;
    }
  }

  // Structured non-PII operational log for observability
  console.info("[ADXverse Enquiry]", {
    referenceId,
    division: data.division,
    channel: data.channel,
    source: data.source || "unspecified",
    forwarded,
  });

  return NextResponse.json({
    ok: true,
    referenceId,
    forwarded,
    message: `Your enquiry (${referenceId}) has been validated and recorded. Our team will review the requirement and reach out shortly.`,
  });
}
