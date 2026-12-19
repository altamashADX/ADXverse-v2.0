import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { DivisionStage } from "@/components/sections/DivisionStage";
import { BlueprintLedger } from "@/components/sections/BlueprintLedger";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { INDUSTRIES } from "@/content/industries";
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

const MARQUEE_WORDS = [
  "AI Systems",
  "Brand Growth",
  "Digital Infrastructure",
  "Architectural Signage",
  "Spatial Design",
  "ADX OS Initiative",
  "Kolkata → India",
];

const OPERATING_STAGES = [
  {
    index: "01",
    label: "Services",
    headline: "Immediate commercial value",
    body: "Solving real operational, brand, software and physical execution problems—funding growth through genuine customer demand.",
  },
  {
    index: "02",
    label: "Systems",
    headline: "Repeatable solutions",
    body: "Field engagements reveal recurring friction points across Indian MSMEs and corporates that can be codified into reliable delivery systems.",
  },
  {
    index: "03",
    label: "Products",
    headline: "Proprietary IP creation",
    body: "Proven workflows mature into software products and internal operating tools—led by our ongoing ADX OS initiative.",
  },
  {
    index: "04",
    label: "Platforms",
    headline: "Industry-scale infrastructure",
    body: "Long-term ambition: connect validated products into shared platforms serving sectors far beyond Kolkata and Eastern India.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 01 · FULL-BLEED CUSTOM GLSL 3D MONOLITH HERO */}
      <HeroSection />

      {/* KINETIC ARCHITECTURAL MARQUEE DIVIDER */}
      <div
        className="editorial-marquee overflow-hidden border-y border-white/10 bg-[#0A0A0C] py-5"
        aria-hidden="true"
      >
        <div className="editorial-marquee-track items-center gap-12 pr-12">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="flex shrink-0 items-center gap-12 whitespace-nowrap font-display text-sm uppercase tracking-[0.28em] text-[#9A9FA8]"
            >
              <span>{word}</span>
              <span className="font-serif italic text-base text-[#D4AF37]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 02 · WARM BONE ALABASTER — MONUMENTAL EDITORIAL MANIFESTO */}
      <section
        id="manifesto"
        className="arch-grid-light relative scroll-mt-20 bg-[#F2EFE9] text-[#0A0A0C]"
      >
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14 lg:py-36">
          <ScrollReveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#7D6110]">
              (01) — Manifesto
            </p>
            <h2 className="mt-7 max-w-[18ch] font-display text-[clamp(2.4rem,5.8vw,5.4rem)] font-light leading-[0.98] tracking-[-0.04em] text-[#0A0A0C]">
              Not an agency silo.{" "}
              <span className="font-serif italic font-normal text-[#7D6110]">
                A living system
              </span>{" "}
              built to ship, endure and scale.
            </h2>
          </ScrollReveal>

          <div className="editorial-rule-light my-14" />

          <div className="grid gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <p className="text-[16px] leading-[1.78] text-[#353942] sm:text-[17.5px]">
                ADXverse unites technology, creativity and engineering under one
                disciplined operating model. Starting with Indian MSMEs across
                Kolkata and Eastern India, we solve real commercial bottlenecks
                without inflated promises or fragmented vendor handoffs.
              </p>
              <Link
                href="/about"
                data-cursor="READ"
                className="link-sweep mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0A0A0C] hover:text-[#7D6110]"
              >
                <span>Read the group thesis</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </ScrollReveal>

            {/* Pure Hairline Progression Strip — NO boxed cards */}
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7">
              {OPERATING_STAGES.map((stage, i) => (
                <ScrollReveal key={stage.index} delay={i * 0.06}>
                  <div className="border-t border-[#0A0A0C]/20 pt-5">
                    <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em]">
                      <span className="text-[#7D6110]">{stage.index}</span>
                      <span className="text-[#666A73]">{stage.label}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.02em] text-[#0A0A0C]">
                      {stage.headline}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.68] text-[#464A52]">
                      {stage.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · VOID BLACK — FULL-BLEED MORPHING 3D DIVISION STAGE */}
      <DivisionStage />

      {/* 04 · ARCHITECTURAL WHITE — MONUMENTAL TYPOGRAPHIC INDUSTRIES INDEX */}
      <section className="bg-white text-[#0A0A0C]">
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#7D6110]">
                (03) — Sectors
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.0] tracking-[-0.035em]">
                Industries we{" "}
                <span className="font-serif italic font-normal text-[#7D6110]">
                  engineer for.
                </span>
              </h2>
            </div>
            <Link
              href="/industries"
              data-cursor="ALL"
              className="link-sweep font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0C] hover:text-[#7D6110]"
            >
              <span>Explore sector briefs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>

          {/* Giant interactive editorial typography index */}
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-4 border-y border-[#0A0A0C]/15 py-12 sm:gap-x-8 sm:py-16">
            {INDUSTRIES.map((ind, idx) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                data-cursor="SECTOR"
                className="group inline-flex items-baseline gap-2.5 font-display text-[clamp(1.7rem,3.9vw,3.6rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#0A0A0C]/35 transition-all duration-300 hover:text-[#0A0A0C]"
              >
                <span className="font-mono text-[11px] text-[#7D6110] opacity-70 group-hover:opacity-100">
                  0{idx + 1}
                </span>
                <span className="group-hover:font-serif group-hover:italic">
                  {ind.shortName}
                </span>
                {idx < INDUSTRIES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-2 text-[#0A0A0C]/15 sm:ml-4"
                  >
                    /
                  </span>
                )}
              </Link>
            ))}
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[#464A52]">
            Select any sector to inspect how AI automation, digital platforms,
            growth strategy, fabrication and spatial design combine around real
            buyer constraints.
          </p>
        </div>
      </section>

      {/* 05 · OBSIDIAN — SWISS EXECUTION / BLUEPRINT LEDGER */}
      <BlueprintLedger />

      {/* 06 · STICKY SPLIT-SCROLL — EIGHT OPERATING STANDARDS */}
      <section className="bg-[#070708] text-[#F2EFE9]">
        <div className="mx-auto max-w-[1600px] border-t border-white/10 px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E7C96D]">
                (05) — Discipline
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-light leading-[1.0] tracking-[-0.035em] text-white">
                Eight standards.{" "}
                <span className="font-serif italic font-normal text-gold-gradient">
                  Zero hype.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-[1.75] text-[#9A9FA8]">
                Every engagement—whether software, automation, growth, physical
                fabrication or spatial architecture—is governed by the same
                accountability rules.
              </p>
              <p className="mt-8 border-l border-[#D4AF37]/50 pl-4 font-mono text-[10.5px] leading-[1.7] text-[#8E939E]">
                Exploratory concepts such as ADX Commerce, ADX Ventures and ADX
                Agri remain future strategic options and are not currently
                operating divisions.
              </p>
            </div>

            <div className="border-t border-white/15 lg:col-span-7">
              {ADXVERSE.philosophy.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.03}>
                  <div className="grid gap-3 border-b border-white/15 py-7 sm:grid-cols-12 sm:items-baseline sm:py-8">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#D4AF37] sm:col-span-2">
                      /0{idx + 1}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-xl font-light tracking-[-0.02em] text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-sm leading-[1.7] text-[#A2A7B2]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 · WARM BONE ALABASTER — EDITORIAL INSIGHTS & ACCESSIBLE FAQ */}
      <section className="bg-[#F2EFE9] text-[#0A0A0C]">
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#7D6110]">
                (06) — Journal
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.0] tracking-[-0.035em]">
                Direct answers,{" "}
                <span className="font-serif italic font-normal text-[#7D6110]">
                  plainly written.
                </span>
              </h2>
            </div>
            <Link
              href="/insights"
              data-cursor="READ"
              className="link-sweep font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0C] hover:text-[#7D6110]"
            >
              <span>All insights</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>

          <div className="border-t border-[#0A0A0C]/15">
            {INSIGHTS.slice(0, 4).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                data-cursor="READ"
                className="group grid gap-4 border-b border-[#0A0A0C]/15 py-7 transition-colors hover:bg-black/[0.025] lg:grid-cols-12 lg:items-center"
              >
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#7D6110] lg:col-span-2">
                  {article.divisionLabel}
                </span>
                <h3 className="font-display text-xl font-light tracking-[-0.02em] text-[#0A0A0C] transition-transform duration-300 group-hover:translate-x-1.5 lg:col-span-6 sm:text-2xl">
                  {article.title}
                </h3>
                <p className="text-xs text-[#666A73] lg:col-span-2">
                  {article.category} · {article.readTime}
                </p>
                <div className="flex lg:col-span-2 lg:justify-end">
                  <ArrowUpRight
                    className="h-5 w-5 text-[#464A52] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7D6110]"
                    aria-hidden
                  />
                </div>
              </Link>
            ))}
          </div>

          {/* FAQ + Verified Entity Snapshot */}
          <div className="mt-24 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7D6110]">
                Entity Record
              </p>
              <dl className="mt-6 border-t border-[#0A0A0C]/15 text-sm">
                {[
                  { k: "Group", v: ADXVERSE.name },
                  { k: "Base", v: ADXVERSE.contact.address.full },
                  { k: "Direct", v: ADXVERSE.contact.phoneDisplay },
                  { k: "Email", v: ADXVERSE.contact.publicEmail },
                  { k: "Reach", v: "Kolkata · Eastern India · Beyond" },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex items-baseline justify-between gap-6 border-b border-[#0A0A0C]/15 py-3.5"
                  >
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#666A73]">
                      {row.k}
                    </dt>
                    <dd className="text-right font-medium text-[#0A0A0C]">
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7D6110]">
                Frequently Asked
              </p>
              <div className="mt-6 border-t border-[#0A0A0C]/15">
                {HOMEPAGE_FAQS.map((faq) => (
                  <details
                    key={faq.question}
                    className="group border-b border-[#0A0A0C]/15 py-5"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-normal text-[#0A0A0C]">
                      <span>{faq.question}</span>
                      <Plus
                        className="faq-plus h-4 w-4 shrink-0 text-[#7D6110] transition-transform duration-200"
                        aria-hidden
                      />
                    </summary>
                    <p className="mt-3 max-w-2xl text-sm leading-[1.72] text-[#464A52]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 · MONUMENTAL CONVERSION INVITATION */}
      <section className="relative overflow-hidden bg-[#070708] text-[#F2EFE9]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 60% at 50% 100%, rgba(212,175,55,0.14) 0%, transparent 72%)",
          }}
        />
        <div className="relative mx-auto max-w-[1600px] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E7C96D]">
            (07) — Initiate
          </p>
          <Link
            href="/contact"
            data-cursor="TALK"
            className="group mt-6 inline-block"
          >
            <h2 className="font-display text-[clamp(2.8rem,7.2vw,6.8rem)] font-light leading-[0.95] tracking-[-0.045em] text-white transition-colors duration-300 group-hover:text-gold-gradient">
              Build with{" "}
              <span className="font-serif italic font-normal text-gold-gradient">
                ADXverse.
              </span>
            </h2>
          </Link>

          <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-white/15 pt-8">
            <Link
              href="/contact"
              data-cursor="START"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F5F3EE] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#070708] transition-colors hover:bg-[#D4AF37]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={ADXVERSE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4D8E0] hover:text-[#E7C96D]"
            >
              <span>WhatsApp · {ADXVERSE.contact.phoneDisplay}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>

            <a
              href={ADXVERSE.contact.publicEmailHref}
              className="link-sweep font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4D8E0] hover:text-[#E7C96D]"
            >
              <span>{ADXVERSE.contact.publicEmail}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
