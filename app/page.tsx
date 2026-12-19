import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cpu,
  Layers3,
  Plus,
  Repeat,
  ShieldCheck,
  Target,
} from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { EcosystemExplorer } from "@/components/sections/EcosystemExplorer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";
import { DIVISIONS } from "@/content/divisions";
import { INDUSTRIES } from "@/content/industries";
import { CAPABILITY_BLUEPRINTS } from "@/content/projects";
import { INSIGHTS } from "@/content/insights";
import { HOMEPAGE_FAQS } from "@/content/faqs";
import { ADXVERSE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "ADXverse | Building Businesses. Creating Technology. Scaling Innovation.",
  description:
    "ADXverse is a technology, creativity and engineering group solving real commercial problems across five connected divisions: ADX AI, ADX Growth, ADX Digital, ADX Nexus and ADX Studios.",
  path: "/",
});

const OPERATING_STAGES = [
  {
    step: "01",
    label: "Services",
    title: "Immediate Commercial Value",
    description:
      "Delivering real client work across AI automation, growth, software, physical signage and spatial design—creating cash flow and operational insight.",
  },
  {
    step: "02",
    label: "Repeatable Solutions",
    title: "Standardised Execution Systems",
    description:
      "Recurring bottlenecks across MSMEs and corporate engagements reveal patterns that can be solved faster, more reliably and with tighter quality control.",
  },
  {
    step: "03",
    label: "Proprietary Products",
    title: "Software & IP Creation",
    description:
      "Validated internal workflows evolve into proprietary software initiatives—such as ADX OS—designed around genuine operating conditions.",
  },
  {
    step: "04",
    label: "Scalable Platforms",
    title: "Industry-Wide Infrastructure",
    description:
      "Long-term ambition: proven products connect into shared infrastructure capable of serving entire sectors beyond Kolkata and Eastern India.",
  },
];

const TECH_PILLARS = [
  {
    icon: Cpu,
    title: "Practical AI & ADX OS Initiative",
    description:
      "Our proprietary software work starts from real internal and client workflows—prioritising reliability, auditability and grounded retrieval over hype.",
  },
  {
    icon: Layers3,
    title: "Shared Engineering Standards",
    description:
      "TypeScript architectures, server-side validation, structured data hygiene and security-first API contracts strengthen every division’s output.",
  },
  {
    icon: Repeat,
    title: "Digital-to-Physical Continuity",
    description:
      "Brand identity, web platforms, architectural drawings and fabricated installations align under one group standard rather than fragmented vendors.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence Over Exaggeration",
    description:
      "No invented client rosters, fake statistics or generic promises. Scope, material specs, costs and timelines are verified before commitment.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 01 · DARK CINEMATIC HERO + 3D ORBITAL OVERLAY + 5-DIVISION DECK */}
      <HeroSection />

      {/* 02 · ARCHITECTURAL WHITE — Brand Positioning & Operating Model */}
      <section
        id="ecosystem-narrative"
        className="arch-grid-light relative bg-white text-[#141518]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <ScrollReveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#8A6B13]">
                Who ADXverse Is
              </p>
              <h2 className="mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-[#141518] sm:text-4xl lg:text-[2.95rem]">
                A multidisciplinary group engineered around real commercial
                problems—not isolated agency silos.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15.5px] leading-[1.75] text-[#4B5059]">
                ADXverse is not simply an AI agency, a marketing agency, a
                software studio or a signage fabricator. It is a structured
                business ecosystem beginning with Indian MSMEs in Kolkata and
                Eastern India—built to solve operational friction today while
                developing repeatable systems and proprietary technology for
                scale.
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#141518] underline decoration-[#D4AF37] decoration-2 underline-offset-4 transition-colors hover:text-[#8A6B13]"
              >
                <span>Read the ADXverse story &amp; model</span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </ScrollReveal>

          <div className="editorial-rule-light my-12" />

          {/* Four-Stage Progression Model */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OPERATING_STAGES.map((stage, i) => (
              <ScrollReveal key={stage.step} delay={i * 0.06}>
                <article className="flex h-full flex-col justify-between border-t-2 border-[#141518]/12 pt-5 transition-colors hover:border-[#D4AF37]">
                  <div>
                    <div className="flex items-center justify-between font-display text-[11px] uppercase tracking-[0.2em]">
                      <span className="text-[#8A6B13]">{stage.step}</span>
                      <span className="text-[#666C77]">{stage.label}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-[#141518]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.68] text-[#4B5059]">
                      {stage.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · DEEP CHARCOAL — Interactive 3D Architectural Ecosystem Explorer */}
      <EcosystemExplorer />

      {/* 04 · WARM ALABASTER — Five Equal-Priority Divisions Editorial Matrix */}
      <section className="bg-[#F4F3EF] text-[#141518]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#8A6B13]">
                Five Core Divisions
              </p>
              <h2 className="mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-[#141518] sm:text-4xl lg:text-[2.85rem]">
                Equal authority. Clear accountability. Distinct craft.
              </h2>
            </div>
            <Link
              href="/businesses"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#141518]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#141518] transition-colors hover:border-[#8A6B13] hover:text-[#8A6B13]"
            >
              <span>Compare all divisions</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((division, idx) => (
              <ScrollReveal key={division.slug} delay={idx * 0.05}>
                <Link
                  href={`/businesses/${division.slug}`}
                  className="surface-light group flex h-full flex-col justify-between rounded-xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#141518]/10 bg-[#F4F3EF]">
                        <DivisionIcon
                          iconKey={division.iconKey}
                          className="h-5 w-5 text-[#8A6B13]"
                        />
                      </span>
                      <span className="font-display text-xs tracking-[0.2em] text-[#666C77]">
                        {division.index}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-medium text-[#141518]">
                      {division.name}
                    </h3>
                    <p className="mt-1 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#8A6B13]">
                      {division.shortTagline}
                    </p>
                    <p className="mt-3 text-sm leading-[1.68] text-[#4B5059]">
                      {division.directAnswer}
                    </p>
                    <ul className="mt-5 space-y-1.5 border-t border-[#141518]/8 pt-4 text-xs text-[#4B5059]">
                      {division.subservices.map((sub) => (
                        <li key={sub.slug} className="flex items-center gap-2">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-[#8A6B13]" />
                          <span>{sub.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#141518] group-hover:text-[#8A6B13]">
                    <span>Discover {division.name}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </div>
                </Link>
              </ScrollReveal>
            ))}

            {/* Coordinated Multi-Division Programme Card */}
            <ScrollReveal delay={0.28}>
              <div className="flex h-full flex-col justify-between rounded-xl bg-[#0D0D0D] p-7 text-white">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E7C96D]">
                      <Target className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-display text-xs tracking-[0.2em] text-[#989EA8]">
                      GROUP
                    </span>
                  </div>
                  <p className="mt-6 font-display text-[11px] uppercase tracking-[0.2em] text-[#E7C96D]">
                    Multi-Division Coordination
                  </p>
                  <h3 className="mt-2 text-xl font-light text-white">
                    Need software, brand strategy and physical execution together?
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#B8BEC9]">
                    Share the commercial objective once. We map which divisions
                    belong in scope—with clear deliverables, commercial terms
                    and single-point accountability agreed before build begins.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-[4px] bg-white px-5 py-2.5 text-xs font-semibold text-[#0D0D0D] transition-colors hover:bg-[#E7C96D]"
                >
                  <span>Build With ADXverse</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 05 · GRAPHITE — Technology, Innovation & Shared Systems */}
      <section className="relative bg-[#0D0D0D] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#E7C96D]">
                Technology &amp; Innovation
              </p>
              <h2 className="text-hero-gradient mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] sm:text-4xl">
                Built on discipline, not hype.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.72] text-[#B8BEC9]">
                Shared infrastructure allows independent divisions to execute at
                a higher engineering and creative baseline. As engagements
                reveal recurring operational patterns, we codify them into
                reusable systems and proprietary initiatives like ADX OS.
              </p>
              <div className="editorial-rule-dark my-8" />
              <p className="text-xs leading-relaxed text-[#989EA8]">
                Note on future opportunities: exploratory concepts such as ADX
                Commerce, ADX Ventures and ADX Agri remain long-term strategic
                options and are{" "}
                <strong className="font-medium text-[#D4D8E0]">
                  not currently operating divisions
                </strong>
                .
              </p>
            </ScrollReveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {TECH_PILLARS.map(({ icon: Icon, title, description }, idx) => (
                <ScrollReveal key={title} delay={idx * 0.06}>
                  <article className="surface-panel h-full rounded-xl p-6 sm:p-7">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E7C96D]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-medium text-white">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.68] text-[#989EA8]">
                      {description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · ARCHITECTURAL WHITE — Selected Delivery Blueprints (Projects) */}
      <section className="bg-white text-[#141518]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#8A6B13]">
                Projects &amp; Delivery Blueprints
              </p>
              <h2 className="mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-[#141518] sm:text-4xl">
                Transparent execution frameworks ready for verified case studies.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5059]">
                Client names, project photography and measured outcomes are
                published strictly with formal permission. Inspect our active
                delivery architectures across every division.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#0D0D0D] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#8A6B13]"
            >
              <span>View all blueprints</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_BLUEPRINTS.map((bp, i) => (
              <ScrollReveal key={bp.id} delay={i * 0.05}>
                <Link
                  href={`/projects/${bp.slug}`}
                  className="surface-light group flex h-full flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-display text-[10.5px] uppercase tracking-[0.18em]">
                      <span className="text-[#8A6B13]">{bp.divisionLabel}</span>
                      <span className="text-[#666C77]">{bp.industryLabel}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-[#141518] group-hover:text-[#8A6B13]">
                      {bp.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-[#4B5059]">
                      {bp.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#141518]/8 pt-4 text-xs">
                    <span className="text-[#666C77]">Delivery Blueprint</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#141518] group-hover:text-[#8A6B13]">
                      <span>Inspect</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · BRUSHED SILVER MIST — Industries Served */}
      <section className="border-y border-[#141518]/10 bg-[#ECEEF1] text-[#141518]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#8A6B13]">
                Industries Served
              </p>
              <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#141518] sm:text-4xl">
                Built around real sector requirements
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141518] hover:text-[#8A6B13]"
            >
              <span>Explore all eight sectors</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#141518]/10 bg-white/85 p-5 transition-all hover:border-[#8A6B13]/50 hover:bg-white hover:shadow-md"
              >
                <div>
                  <h3 className="text-base font-medium text-[#141518] group-hover:text-[#8A6B13]">
                    {ind.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5059]">
                    {ind.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#666C77] group-hover:text-[#141518]">
                  <span>View sector</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 08 · GRAPHITE — Why ADXverse (Core Philosophy) */}
      <section className="bg-[#111113] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <ScrollReveal className="max-w-2xl">
            <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#E7C96D]">
              Why ADXverse
            </p>
            <h2 className="text-hero-gradient mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] sm:text-4xl">
              Eight operating principles that govern how we build.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {ADXVERSE.philosophy.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col justify-between bg-[#141417] p-6 transition-colors hover:bg-[#1A1B1F]"
              >
                <span className="font-display text-xs tracking-[0.2em] text-[#D4AF37]">
                  0{idx + 1}
                </span>
                <div className="mt-6">
                  <h3 className="text-base font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.68] text-[#989EA8]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 · ARCHITECTURAL WHITE — Insights & Buyer FAQs */}
      <section className="bg-white text-[#141518]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#8A6B13]">
                Insights &amp; Knowledge
              </p>
              <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#141518]">
                Direct answers across all five divisions
              </h2>
            </div>
            <Link
              href="/insights"
              className="text-sm font-semibold text-[#141518] underline decoration-[#D4AF37] decoration-2 underline-offset-4 hover:text-[#8A6B13]"
            >
              Read all insights →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {INSIGHTS.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="surface-light group flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between font-display text-[10.5px] uppercase tracking-[0.18em]">
                    <span className="text-[#8A6B13]">{article.divisionLabel}</span>
                    <span className="text-[#666C77]">{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-medium text-[#141518] group-hover:text-[#8A6B13]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#4B5059]">
                    {article.directAnswer}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141518] group-hover:text-[#8A6B13]">
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>

          <div className="editorial-rule-light my-16" />

          {/* Verified Entity Snapshot + Accessible FAQ Accordion */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#141518]/10 bg-[#F4F3EF] p-7">
                <p className="font-display text-xs uppercase tracking-[0.2em] text-[#8A6B13]">
                  Verified Entity Profile
                </p>
                <h2 className="mt-3 text-2xl font-light text-[#141518]">
                  ADXverse at a glance
                </h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex flex-col border-b border-[#141518]/10 pb-2.5">
                    <dt className="text-xs text-[#666C77]">Group Name</dt>
                    <dd className="font-medium text-[#141518]">{ADXVERSE.name}</dd>
                  </div>
                  <div className="flex flex-col border-b border-[#141518]/10 pb-2.5">
                    <dt className="text-xs text-[#666C77]">Tagline</dt>
                    <dd className="text-[#141518]">{ADXVERSE.tagline}</dd>
                  </div>
                  <div className="flex flex-col border-b border-[#141518]/10 pb-2.5">
                    <dt className="text-xs text-[#666C77]">Address</dt>
                    <dd className="text-[#141518]">{ADXVERSE.contact.address.full}</dd>
                  </div>
                  <div className="flex flex-col border-b border-[#141518]/10 pb-2.5">
                    <dt className="text-xs text-[#666C77]">Phone &amp; WhatsApp</dt>
                    <dd className="text-[#141518]">{ADXVERSE.contact.phoneDisplay}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-xs text-[#666C77]">Official Email</dt>
                    <dd className="text-[#141518]">{ADXVERSE.contact.publicEmail}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-display text-xs uppercase tracking-[0.22em] text-[#8A6B13]">
                Frequently Asked Questions
              </p>
              <div className="mt-5 divide-y divide-[#141518]/10 rounded-xl border border-[#141518]/10 bg-white">
                {HOMEPAGE_FAQS.map((faq) => (
                  <details key={faq.question} className="group p-5 sm:p-6">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-medium text-[#141518]">
                      <span>{faq.question}</span>
                      <Plus
                        className="faq-plus h-4 w-4 shrink-0 text-[#8A6B13] transition-transform duration-200"
                        aria-hidden
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-[1.7] text-[#4B5059]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 · GRAPHITE — Final Conversion Band */}
      <section className="bg-[#0D0D0D] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#18150D] via-[#131417] to-[#0E0F12] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#E7C96D]">
                <Bot className="h-4 w-4" aria-hidden />
                <span>Start a Conversation</span>
              </div>
              <h2 className="mt-3 text-3xl font-light text-white sm:text-4xl">
                Ready to solve a commercial or technical problem with ADXverse?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B8BEC9]">
                Reach our team on {ADXVERSE.contact.phoneDisplay} (call or
                WhatsApp), email {ADXVERSE.contact.publicEmail}, or submit your
                project brief to connect with the right division.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[4px] bg-white px-6 py-3.5 text-sm font-semibold text-[#0D0D0D] transition-colors hover:bg-[#E7C96D]"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={ADXVERSE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#D4AF37]/75 hover:text-[#E7C96D]"
              >
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
