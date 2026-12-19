import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";
import { DIVISIONS } from "@/content/divisions";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Our Businesses | ADXverse",
  description:
    "Explore ADX AI, ADX Growth, ADX Digital, ADX Nexus and ADX Studios—the five equal-priority divisions of ADXverse.",
  path: "/businesses",
});

export default function BusinessesPage() {
  return (
    <div className="bg-[#08090B] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Businesses", path: "/businesses" },
          ]}
        />

        <div className="mt-10 max-w-3xl border-b border-white/10 pb-12">
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#E7C96D]">
            Five Equal-Priority Divisions
          </p>
          <h1 className="text-hero-gradient mt-4 text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            ADXverse Business Divisions
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#C8CCD4]">
            Each division focuses on a distinct commercial capability and can be
            engaged independently or coordinated alongside other divisions for
            broader technology, creative and physical-execution projects.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {DIVISIONS.map((division) => (
            <Link
              key={division.slug}
              href={`/businesses/${division.slug}`}
              className="surface-panel group grid gap-6 rounded-xl p-6 transition-colors hover:border-[#D4AF37]/55 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <DivisionIcon iconKey={division.iconKey} className="h-5 w-5 text-[#E7C96D]" />
                  </span>
                  <span className="font-display text-xs tracking-[0.2em] text-[#D4AF37]">
                    {division.index}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-medium text-white">
                  {division.name}
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#939AA6]">
                  {division.shortTagline}
                </p>
              </div>

              <div className="lg:col-span-6">
                <p className="text-sm leading-relaxed text-[#C8CCD4]">
                  {division.directAnswer}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {division.subservices.map((sub) => (
                    <span
                      key={sub.slug}
                      className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-[11px] text-[#B8BEC9]"
                    >
                      {sub.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#E7C96D] lg:col-span-2 lg:justify-end">
                <span>View division</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
