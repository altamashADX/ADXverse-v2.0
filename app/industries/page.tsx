import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { INDUSTRIES } from "@/content/industries";
import { getDivisionBySlug } from "@/content/divisions";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Industries We Serve | ADXverse",
  description:
    "Explore how ADXverse capabilities across AI, growth, digital, signage and interior design support businesses, institutions and industry-specific requirements.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div className="bg-[#08090B] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]}
        />

        <div className="mt-10 max-w-3xl border-b border-white/10 pb-12">
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#E7C96D]">
            Sector Applications
          </p>
          <h1 className="text-hero-gradient mt-4 text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Business Solutions by Industry
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#C8CCD4]">
            Different industries combine digital systems, visibility and
            physical environments in different ways. Below is how our five
            divisions map to common commercial and institutional requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {INDUSTRIES.map((industry) => (
            <article key={industry.id} className="surface-panel flex flex-col justify-between rounded-xl p-6 sm:p-8">
              <div>
                <h2 className="text-2xl font-light text-white">{industry.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B8BEC9]">
                  {industry.summary}
                </p>

                <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-[#7D8593]">
                  Typical requirements
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#C8CCD4]">
                  {industry.commonNeeds.map((need) => (
                    <li key={need} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden />
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#7D8593]">
                  Relevant divisions
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {industry.relevantDivisions.map((slug) => {
                    const div = getDivisionBySlug(slug);
                    if (!div) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/businesses/${slug}`}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-[#E7C96D] transition-colors hover:border-[#D4AF37]/65"
                      >
                        <span>{div.name}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
