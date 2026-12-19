import { NextRequest, NextResponse } from "next/server";
import { botRequestSchema } from "@/lib/validation/bot";
import { runAdxBot } from "@/lib/bot/orchestrator";
import { checkRateLimit, getClientKey } from "@/lib/bot/rate-limit";
import { ADXVERSE } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const clientKey = `bot:${getClientKey(req.headers)}`;
  const rate = checkRateLimit(clientKey, 25, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent briefly. Please wait a moment and try again." },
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

  const parsed = botRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  if (parsed.data.intent === "handoff" && parsed.data.lead) {
    const lead = parsed.data.lead;
    if (!lead.email?.trim() && !lead.phone?.trim()) {
      return NextResponse.json(
        { error: "Please provide either an email address or phone number." },
        { status: 400 },
      );
    }

    const referenceId = `ADX-BOT-${Date.now().toString(36).toUpperCase()}`;

    // Optional forward to configured webhook or internal API (never expose secrets)
    const webhookUrl = process.env.ADX_LEAD_WEBHOOK_URL?.trim();
    let forwarded = false;
    if (webhookUrl && webhookUrl.startsWith("https://")) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            channel: "adx-bot",
            receivedAt: new Date().toISOString(),
            ...lead,
          }),
        });
        forwarded = res.ok;
      } catch {
        forwarded = false;
      }
    }

    console.info("[ADX Bot Lead Handoff]", {
      referenceId,
      division: lead.division || "multi-division",
      hasEmail: Boolean(lead.email),
      hasPhone: Boolean(lead.phone),
      forwarded,
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      forwarded,
      message: `Thank you. Your enquiry (${referenceId}) has been recorded for the ADXverse team. For immediate assistance, you can also call or WhatsApp ${ADXVERSE.contact.phoneDisplay} or write to ${ADXVERSE.contact.publicEmail}.`,
    });
  }

  try {
    const result = await runAdxBot(parsed.data.messages);
    return NextResponse.json({
      ok: true,
      ...result,
    });
  } catch (err) {
    console.error("[ADX Bot Error]", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      {
        error: "ADX Bot is temporarily unable to answer. Please contact us directly.",
      },
      { status: 500 },
    );
  }
}
