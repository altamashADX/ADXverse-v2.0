import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { DIVISIONS } from "@/content/divisions";
import { ADXVERSE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "About ADXverse | Our Vision & Businesses",
  description:
    "Discover ADXverse, its five equal-priority business divisions, operating philosophy and approach to technology, creativity and engineering.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-[#08090B] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]}
        />

        <div className="mt-10 max-w-4xl border-b border-white/10 pb-14">
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#E7C96D]">
            About ADXverse
          </p>
          <h1 className="text-hero-gradient mt-4 text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            One group connecting technology, creativity and real-world engineering.
          </h1>
          <p className="mt-6 text-base leading-[1.75] text-[#C8CCD4] sm:text-lg">
            ADXverse is a multi-division business group designed around a simple
            reality: modern businesses rarely need only a logo, only software, or
            only a physical signboard in isolation. By uniting five focused
            divisions under one accountable architecture, ADXverse supports both
            specialist single-division requirements and coordinated programmes.
          </p>
        </div>

        <section className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-light text-white sm:text-3xl">
              Operating philosophy
            </h2>
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#B8BEC9]">
              <p>
                Every division—ADX AI, ADX Growth, ADX Digital, ADX Nexus and
                ADX Studios—carries equal priority and clear domain ownership.
                Each serves distinct commercial needs while sharing consistent
                standards of discovery, documentation and transparency.
              </p>
              <p>
                We begin with Kolkata and Eastern India, building toward
                broader India-wide capability. Service availability, site
                coverage, timelines and commercial terms are verified honestly
                for each project before execution begins.
              </p>
              <p>
                We deliberately publish only verified information—no invented
                rankings, testimonials, awards, unapproved client lists or
                speculative pricing guarantees.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="surface-panel rounded-xl p-7 sm:p-8">
              <p className="font-display text-xs uppercase tracking-[0.2em] text-[#E7C96D]">
                Verified Group Record
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#7D8593]">Official Name</dt>
                  <dd className="mt-1 text-white">{ADXVERSE.name}</dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#7D8593]">Website</dt>
                  <dd className="mt-1 text-white">{ADXVERSE.siteUrl}</dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#7D8593]">Address</dt>
                  <dd className="mt-1 text-white">{ADXVERSE.contact.address.full}</dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#7D8593]">Phone &amp; WhatsApp</dt>
                  <dd className="mt-1 text-white">{ADXVERSE.contact.phoneDisplay}</dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#7D8593]">General Email</dt>
                  <dd className="mt-1 text-white">{ADXVERSE.contact.publicEmail}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#7D8593]">Direct Email</dt>
                  <dd className="mt-1 text-white">{ADXVERSE.contact.directEmail}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-light text-white sm:text-3xl">
              Our five business divisions
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm text-[#E7C96D] hover:text-white"
            >
              <span>Discuss a requirement</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {DIVISIONS.map((d) => (
              <Link
                key={d.slug}
                href={`/businesses/${d.slug}`}
                className="surface-panel group rounded-xl p-5 transition-colors hover:border-[#D4AF37]/50"
              >
                <span className="font-display text-xs text-[#D4AF37]">{d.index}</span>
                <h3 className="mt-2 text-lg font-medium text-white">{d.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#939AA6]">
                  {d.shortTagline}
                </p>
                <ArrowRight
                  className="mt-4 h-4 w-4 text-[#646B78] transition-transform group-hover:translate-x-1 group-hover:text-[#E7C96D]"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
