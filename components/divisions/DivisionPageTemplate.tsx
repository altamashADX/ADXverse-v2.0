import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getDivisionBySlug, type Division } from "@/content/divisions";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema } from "@/lib/schema/jsonld";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";

export function DivisionPageTemplate({ division }: { division: Division }) {
  const related = division.relatedSlugs
    .map((slug) => getDivisionBySlug(slug))
    .filter((d): d is Division => Boolean(d));

  return (
    <div className="bg-[#08090B] pt-24 pb-20 sm:pt-28 lg:pb-28">
      <JsonLd data={serviceSchema(division)} />

      {/* Header Band */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Businesses", path: "/businesses" },
            { name: division.name, path: `/businesses/${division.slug}` },
          ]}
        />

        <div className="mt-10 grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10">
                <DivisionIcon iconKey={division.iconKey} className="h-5 w-5 text-[#E7C96D]" />
              </span>
              <span className="font-display text-xs font-medium uppercase tracking-[0.22em] text-[#E7C96D]">
                {division.eyebrow}
              </span>
            </div>

            <h1 className="text-hero-gradient mt-6 text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-[3.6rem]">
              {division.h1}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-[1.72] text-[#C8CCD4] sm:text-lg">
              {division.directAnswer}
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href={`/contact?division=${division.slug}`}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#F5F6F8] px-6 py-3.5 text-sm font-semibold text-[#08090B] transition-colors hover:bg-white"
            >
              <span>{division.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        <p className="font-display text-xs uppercase tracking-[0.22em] text-[#939AA6]">
          What this division includes
        </p>
        <h2 className="mt-3 text-2xl font-light text-white sm:text-3xl">
          Core focus areas
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {division.subservices.map((sub, idx) => (
            <article key={sub.slug} className="surface-panel rounded-xl p-6 sm:p-8">
              <span className="font-display text-xs tracking-[0.2em] text-[#D4AF37]">
                0{idx + 1}
              </span>
              <h3 className="mt-3 text-xl font-medium text-white">{sub.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#C8CCD4]">
                {sub.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#939AA6]">
                {sub.details}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Who it helps & problems solved */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="surface-panel rounded-xl p-7 sm:p-8">
            <h2 className="text-xl font-medium text-white">Who should use {division.name}?</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#C8CCD4]">
              {division.whoItHelps.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-panel rounded-xl p-7 sm:p-8">
            <h2 className="text-xl font-medium text-white">Problems it helps solve</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#C8CCD4]">
              {division.problemsSolved.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        <p className="font-display text-xs uppercase tracking-[0.22em] text-[#939AA6]">
          How the process works
        </p>
        <h2 className="mt-3 text-2xl font-light text-white sm:text-3xl">
          Delivery approach
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {division.process.map((phase) => (
            <div key={phase.step} className="surface-panel rounded-xl p-6">
              <span className="font-display text-xs tracking-[0.22em] text-[#E7C96D]">
                {phase.step}
              </span>
              <h3 className="mt-3 text-base font-medium text-white">{phase.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#939AA6]">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cost factors & Limitations */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="surface-panel rounded-xl p-7 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-medium text-white">
              What affects project cost?
            </h2>
            <p className="mt-2 text-sm text-[#939AA6]">
              Commercial terms are prepared only after reviewing confirmed
              requirements. Primary factors include:
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#C8CCD4]">
              {division.costFactors.map((factor) => (
                <li key={factor} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-panel rounded-xl p-7 sm:p-8 lg:col-span-5">
            <h2 className="text-xl font-medium text-white">Scope &amp; verification note</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C8CCD4]">
              {division.limitationsNote}
            </p>
            <div className="mt-6">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E7C96D] hover:text-white"
              >
                <span>View delivery blueprints</span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        <p className="font-display text-xs uppercase tracking-[0.22em] text-[#939AA6]">
          Frequently asked questions
        </p>
        <h2 className="mt-3 text-2xl font-light text-white sm:text-3xl">
          Common questions about {division.name}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {division.faqs.map((faq) => (
            <article key={faq.question} className="surface-panel rounded-xl p-6">
              <h3 className="text-base font-medium text-white">{faq.question}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8BEC9]">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Related Divisions */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-12">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#939AA6]">
              Connected capabilities
            </p>
            <h2 className="mt-2 text-2xl font-light text-white">
              Divisions often paired with {division.name}
            </h2>
          </div>
          <Link
            href="/businesses"
            className="text-sm text-[#E7C96D] hover:text-white"
          >
            View all five divisions →
          </Link>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              href={`/businesses/${rel.slug}`}
              className="surface-panel group flex items-center justify-between rounded-xl p-6 transition-colors hover:border-[#D4AF37]/50"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                  <DivisionIcon iconKey={rel.iconKey} className="h-5 w-5 text-[#E7C96D]" />
                </span>
                <div>
                  <h3 className="text-lg font-medium text-white">{rel.name}</h3>
                  <p className="text-sm text-[#939AA6]">{rel.shortTagline}</p>
                </div>
              </div>
              <ArrowRight
                className="h-5 w-5 text-[#939AA6] transition-transform group-hover:translate-x-1 group-hover:text-[#E7C96D]"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
