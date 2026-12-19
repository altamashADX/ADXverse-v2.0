import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { VisualShowcaseReel } from "@/components/sections/VisualShowcaseReel";
import { DivisionStage } from "@/components/sections/DivisionStage";
import { SolutionConfigurator } from "@/components/sections/SolutionConfigurator";
import { SystemComparison } from "@/components/sections/SystemComparison";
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
  "Digital Flagships",
  "Architectural Signage",
  "Spatial Design",
  "ADX OS Initiative",
  "Kolkata → Global",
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
      {/* 00 · FULL-BLEED ARCHITECTURAL HERO + FLOATING GOLD EMBERS */}
      <HeroSection />

      {/* KINETIC GOLD-STAR MARQUEE */}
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

      {/* 01 · ASYMMETRIC BENTO ARCHITECTURAL VISUAL REEL */}
      <VisualShowcaseReel />

      {/* 02 · INTERACTIVE CURSOR-TRACKING HOVER-PLATE DIVISION STAGE */}
      <DivisionStage />

      {/* 03 · INTERACTIVE "WHAT ARE YOU BUILDING?" CUSTOMER CONFIGURATOR */}
      <SolutionConfigurator />

      {/* 04 · INTERACTIVE FRAGMENTED VS CONNECTED DRAG COMPARISON */}
      <SystemComparison />

      {/* 05 · ARCHITECTURAL WHITE — MANIFESTO & 4-STAGE MODEL */}
      <section
        id="manifesto"
        className="arch-grid-light relative scroll-mt-20 bg-white text-[#0A0A0C]"
      >
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
          <ScrollReveal>
            <p className="font-serif text-lg italic text-[#7D6110]">
              Operating thesis
            </p>
            <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2.2rem,4.9vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#0A0A0C]">
              Not an agency silo.{" "}
              <span className="font-serif font-normal italic text-[#7D6110]">
                A living system
              </span>{" "}
              built to ship, endure and scale.
            </h2>
          </ScrollReveal>

          <div className="editorial-rule-light my-12" />

          <div className="grid gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <p className="text-[16px] leading-[1.78] text-[#353942] sm:text-[17px]">
                Starting with Indian MSMEs in Kolkata and Eastern India,
                ADXverse solves commercial friction today while systematically
                building repeatable solutions, software products and long-term
                industry infrastructure.
              </p>
              <Link
                href="/about"
                data-cursor="Read"
                className="link-sweep mt-7 text-[14px] font-medium text-[#0A0A0C] hover:text-[#7D6110]"
              >
                <span>Read the group thesis</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </ScrollReveal>

            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7">
              {OPERATING_STAGES.map((stage, i) => (
                <ScrollReveal key={stage.index} delay={i * 0.05}>
                  <div className="border-t border-[#0A0A0C]/20 pt-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium tabular-nums text-[#7D6110]">{stage.index}</span>
                      <span className="font-serif text-sm italic text-[#666A73]">{stage.label}</span>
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

          {/* Monumental Typographic Industries Strip */}
          <div className="mt-24 border-t border-[#0A0A0C]/15 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
              <p className="font-serif text-lg italic text-[#7D6110]">
                Industries we engineer for
              </p>
              <Link
                href="/industries"
                data-cursor="All"
                className="link-sweep text-[14px] font-medium text-[#0A0A0C] hover:text-[#7D6110]"
              >
                <span>All eight sectors</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-4 sm:gap-x-8">
              {INDUSTRIES.map((ind, idx) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  data-cursor="Sector"
                  className="group inline-flex items-baseline gap-2.5 font-display text-[clamp(1.6rem,3.6vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0A0A0C]/35 transition-all duration-300 hover:text-[#0A0A0C]"
                >
                  <span className="text-xs font-normal tabular-nums text-[#7D6110] opacity-75 group-hover:opacity-100">
                    0{idx + 1}
                  </span>
                  <span className="group-hover:font-serif group-hover:italic">
                    {ind.shortName}
                  </span>
                  {idx < INDUSTRIES.length - 1 && (
                    <span aria-hidden="true" className="ml-2 text-[#0A0A0C]/15 sm:ml-4">
                      /
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · OBSIDIAN — SWISS EXECUTION / BLUEPRINT LEDGER */}
      <BlueprintLedger />

      {/* 07 · STICKY SPLIT-SCROLL — EIGHT OPERATING STANDARDS */}
      <section className="bg-[#070708] text-[#F2EFE9]">
        <div className="mx-auto max-w-[1600px] border-t border-white/10 px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="font-serif text-lg italic text-[#E7C96D]">
                Our standards
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-white">
                Eight rules.{" "}
                <span className="font-serif font-normal italic text-gold-gradient">
                  Zero hype.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-[1.75] text-[#9A9FA8]">
                Every engagement—software, AI, growth, physical fabrication or
                spatial design—follows identical commercial discipline.
              </p>
              <p className="mt-8 border-l border-[#D4AF37]/50 pl-4 text-xs leading-[1.7] text-[#9A9FA8]">
                Exploratory concepts such as ADX Commerce, ADX Ventures and ADX
                Agri remain future strategic options and are not currently
                operating divisions.
              </p>
            </div>

            <div className="border-t border-white/15 lg:col-span-7">
              {ADXVERSE.philosophy.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.03}>
                  <div className="grid gap-3 border-b border-white/15 py-7 sm:grid-cols-12 sm:items-baseline sm:py-8">
                    <span className="text-xs font-medium tabular-nums text-[#D4AF37] sm:col-span-2">
                      0{idx + 1}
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

      {/* 08 · BONE ALABASTER — EDITORIAL JOURNAL, ENTITY & FAQs */}
      <section className="bg-[#F2EFE9] text-[#0A0A0C]">
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
            <div>
              <p className="font-serif text-lg italic text-[#7D6110]">
                Journal &amp; guides
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
                Direct answers,{" "}
                <span className="font-serif font-normal italic text-[#7D6110]">
                  plainly written.
                </span>
              </h2>
            </div>
            <Link
              href="/insights"
              data-cursor="Read"
              className="link-sweep text-[14px] font-medium text-[#0A0A0C] hover:text-[#7D6110]"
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
                data-cursor="Read"
                className="group grid gap-4 border-b border-[#0A0A0C]/15 py-7 transition-colors hover:bg-black/[0.025] lg:grid-cols-12 lg:items-center"
              >
                <span className="font-serif text-sm italic text-[#7D6110] lg:col-span-2">
                  {article.divisionLabel}
                </span>
                <h3 className="font-display text-xl font-light tracking-[-0.02em] text-[#0A0A0C] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl lg:col-span-6">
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

          <div className="mt-24 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-serif text-base italic text-[#7D6110]">
                Entity record
              </p>
              <dl className="mt-5 border-t border-[#0A0A0C]/15 text-sm">
                {[
                  { k: "Group", v: ADXVERSE.name },
                  { k: "Base", v: ADXVERSE.contact.address.full },
                  { k: "Direct", v: ADXVERSE.contact.phoneDisplay },
                  { k: "Email", v: ADXVERSE.contact.publicEmail },
                  { k: "Reach", v: "Kolkata · Eastern India · Global" },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex items-baseline justify-between gap-6 border-b border-[#0A0A0C]/15 py-3.5"
                  >
                    <dt className="text-xs font-medium text-[#666A73]">
                      {row.k}
                    </dt>
                    <dd className="text-right font-medium tabular-nums text-[#0A0A0C]">
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <p className="font-serif text-base italic text-[#7D6110]">
                Frequently asked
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

      {/* MONUMENTAL CLOSING CONVERSION SHOWCASE */}
      <section className="relative overflow-hidden bg-[#070708] text-[#F2EFE9]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 65% at 50% 100%, rgba(212,175,55,0.16) 0%, transparent 72%)",
          }}
        />
        <div className="relative mx-auto max-w-[1600px] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
          <p className="font-serif text-lg italic text-[#E7C96D]">
            Ready when you are
          </p>
          <Link href="/contact" data-cursor="Talk" className="group mt-5 inline-block">
            <h2 className="font-display text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-gold-gradient">
              Build with{" "}
              <span className="font-serif font-normal italic text-gold-gradient">
                ADXverse.
              </span>
            </h2>
          </Link>

          <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-white/15 pt-8">
            <Link
              href="/contact"
              data-cursor="Start"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F5F3EE] px-7 py-4 text-[14px] font-semibold text-[#070708] transition-colors hover:bg-[#D4AF37]"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={ADXVERSE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep text-[14px] tabular-nums text-[#D4D8E0] hover:text-[#E7C96D]"
            >
              <span>WhatsApp · {ADXVERSE.contact.phoneDisplay}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>

            <a
              href={ADXVERSE.contact.publicEmailHref}
              className="link-sweep text-[14px] text-[#D4D8E0] hover:text-[#E7C96D]"
            >
              <span>{ADXVERSE.contact.publicEmail}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
