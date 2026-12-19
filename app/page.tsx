import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Compass, Layers3, ShieldCheck } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";
import { DIVISIONS } from "@/content/divisions";
import { INDUSTRIES } from "@/content/industries";
import { CAPABILITY_BLUEPRINTS } from "@/content/projects";
import { INSIGHTS } from "@/content/insights";
import { HOMEPAGE_FAQS } from "@/content/faqs";
import { ADXVERSE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "ADXverse | Technology, Creativity & Engineering Group",
  description:
    "ADXverse brings technology, creativity and engineering together to build intelligent systems, digital experiences and real-world business solutions.",
  path: "/",
});

const APPROACH_PILLARS = [
  {
    icon: Compass,
    title: "Discovery Before Execution",
    description:
      "Every engagement begins by clarifying the real operational, brand or physical requirement—avoiding unnecessary complexity.",
  },
  {
    icon: Layers3,
    title: "Connected Multi-Division Model",
    description:
      "Engage one specialist division or coordinate multiple ADXverse capabilities around a single agreed scope and handover.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Facts & Accountability",
    description:
      "Scope, pricing factors, material specs, site coverage and timelines are confirmed honestly prior to commitment.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#08090B]">
      {/* Monumental Architectural Hero + Integrated 5-Division Glass Deck */}
      <HeroSection />

      {/* What ADXverse Does */}
      <section
        id="ecosystem-overview"
        className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[#E7C96D]">
              The Group
            </p>
            <h2 className="text-hero-gradient mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[2.9rem]">
              Five divisions built to work independently or as one connected group.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[#B8BEC9]">
              ADXverse connects intelligent automation, brand growth, custom
              software, physical fabrication and spatial design. Businesses,
              corporate clients, institutions and MSMEs can partner with a single
              division or coordinate broader programmes across Kolkata, Eastern
              India and India.
            </p>
          </div>
        </div>

        {/* Equal-priority Division Matrix */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((division) => (
            <Link
              key={division.slug}
              href={`/businesses/${division.slug}`}
              className="surface-panel group flex flex-col justify-between rounded-xl p-6 transition-all hover:border-[#D4AF37]/55 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <DivisionIcon iconKey={division.iconKey} className="h-5 w-5 text-[#E7C96D]" />
                  </span>
                  <span className="font-display text-xs tracking-[0.2em] text-[#646B78]">
                    {division.index}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-medium text-white">
                  {division.name}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#E7C96D]">
                  {division.shortTagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#939AA6]">
                  {division.directAnswer}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#D4D8E0] group-hover:text-[#E7C96D]">
                <span>Explore {division.name}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </div>
            </Link>
          ))}

          {/* Group Synergy Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#19160E] via-[#111318] to-[#0B0D11] p-6 sm:p-7">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.2em] text-[#E7C96D]">
                Multi-Division Projects
              </p>
              <h3 className="mt-4 text-xl font-light text-white">
                Need digital systems and physical brand execution together?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8BEC9]">
                Share your objective once. ADXverse identifies which divisions
                belong in scope—with clear deliverables and responsibilities
                agreed before execution.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-[4px] bg-[#F5F6F8] px-5 py-2.5 text-xs font-semibold text-[#08090B] hover:bg-white"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-y border-white/10 bg-[#0B0D11]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-3">
            {APPROACH_PILLARS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="space-y-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E7C96D]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </span>
                <h2 className="text-xl font-medium text-white">{title}</h2>
                <p className="text-sm leading-relaxed text-[#939AA6]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Delivery Blueprints */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#E7C96D]">
              Industries We Serve
            </p>
            <h2 className="mt-3 text-3xl font-light text-white">
              Structured around real buyer sectors
            </h2>
            <div className="mt-6 space-y-3">
              {INDUSTRIES.slice(0, 4).map((ind) => (
                <div
                  key={ind.id}
                  className="surface-panel rounded-lg px-5 py-4"
                >
                  <h3 className="text-sm font-medium text-white">{ind.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#939AA6]">
                    {ind.summary}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/industries"
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-[#E7C96D] hover:text-white"
            >
              <span>Explore all industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#E7C96D]">
              Projects &amp; Delivery Blueprints
            </p>
            <h2 className="mt-3 text-3xl font-light text-white">
              How each division executes work
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#939AA6]">
              Approved client case studies are published only with formal
              permission. Below are our active delivery frameworks across all
              five divisions.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {CAPABILITY_BLUEPRINTS.slice(0, 4).map((bp) => (
                <article key={bp.id} className="surface-panel rounded-lg p-5">
                  <p className="font-display text-[10.5px] uppercase tracking-[0.18em] text-[#E7C96D]">
                    {bp.divisionLabel}
                  </p>
                  <h3 className="mt-2 text-base font-medium text-white">
                    {bp.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#939AA6]">
                    {bp.summary}
                  </p>
                </article>
              ))}
            </div>
            <Link
              href="/projects"
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-[#E7C96D] hover:text-white"
            >
              <span>View all delivery blueprints</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Insights preview */}
      <section className="border-t border-white/10 bg-[#0B0D11]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.22em] text-[#E7C96D]">
                Insights &amp; Expertise
              </p>
              <h2 className="mt-3 text-3xl font-light text-white">
                Direct answers to common buyer questions
              </h2>
            </div>
            <Link href="/insights" className="text-sm text-[#E7C96D] hover:text-white">
              View all insights →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {INSIGHTS.slice(0, 3).map((article) => (
              <article key={article.slug} className="surface-panel rounded-xl p-6">
                <p className="font-display text-[10.5px] uppercase tracking-[0.18em] text-[#E7C96D]">
                  {article.divisionLabel}
                </p>
                <h3 className="mt-2.5 text-lg font-medium text-white">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#939AA6]">
                  {article.directAnswer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Entity Profile + FAQs */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="surface-panel rounded-xl p-7">
              <p className="font-display text-xs uppercase tracking-[0.2em] text-[#E7C96D]">
                Verified Entity Profile
              </p>
              <h2 className="mt-3 text-2xl font-light text-white">
                ADXverse at a glance
              </h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex flex-col border-b border-white/10 pb-2.5">
                  <dt className="text-xs text-[#7D8593]">Group Name</dt>
                  <dd className="text-white">{ADXVERSE.name}</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5">
                  <dt className="text-xs text-[#7D8593]">Positioning</dt>
                  <dd className="text-white">{ADXVERSE.tagline}</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5">
                  <dt className="text-xs text-[#7D8593]">Address</dt>
                  <dd className="text-white">{ADXVERSE.contact.address.full}</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5">
                  <dt className="text-xs text-[#7D8593]">Phone &amp; WhatsApp</dt>
                  <dd className="text-white">{ADXVERSE.contact.phoneDisplay}</dd>
                </div>
                <div className="flex flex-col">
                  <dt className="text-xs text-[#7D8593]">Official Email</dt>
                  <dd className="text-white">{ADXVERSE.contact.publicEmail}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#E7C96D]">
              Frequently Asked Questions
            </p>
            <div className="mt-5 space-y-3">
              {HOMEPAGE_FAQS.map((faq) => (
                <article key={faq.question} className="surface-panel rounded-xl p-5 sm:p-6">
                  <h3 className="text-base font-medium text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#939AA6]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADX Bot & Contact Band */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#14120C] via-[#111318] to-[#0B0D11] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#E7C96D]">
              <Bot className="h-4 w-4" aria-hidden />
              <span>Ready to start a conversation?</span>
            </div>
            <h2 className="mt-3 text-3xl font-light text-white sm:text-4xl">
              Speak with ADXverse or explore through ADX Bot.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B8BEC9]">
              Reach our team directly on {ADXVERSE.contact.phoneDisplay} (call
              or WhatsApp), write to {ADXVERSE.contact.publicEmail}, or use our
              enquiry form to route your requirement to the right division.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#F5F6F8] px-6 py-3.5 text-sm font-semibold text-[#08090B] hover:bg-white"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={ADXVERSE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] border border-white/25 px-6 py-3.5 text-sm font-medium text-white hover:border-[#D4AF37]/75"
            >
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
