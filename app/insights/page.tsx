import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { INSIGHTS } from "@/content/insights";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Business & Technology Insights | ADXverse",
  description:
    "Practical, answer-first guides covering AI automation, SEO, AEO, GEO, custom software, signage fabrication and commercial interior planning.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div className="bg-[#08090B] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]}
        />

        <div className="mt-10 max-w-3xl border-b border-white/10 pb-12">
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#E7C96D]">
            Answer-First Guides
          </p>
          <h1 className="text-hero-gradient mt-4 text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Business &amp; Technology Insights
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#C8CCD4]">
            Direct, practical answers to common questions businesses ask before
            investing in AI automation, digital growth, custom software,
            signage fabrication or commercial interiors.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {INSIGHTS.map((article) => (
            <article key={article.slug} id={article.slug} className="surface-panel rounded-xl p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-display text-[11px] uppercase tracking-[0.2em] text-[#E7C96D]">
                  {article.divisionLabel}
                </span>
                <span className="text-xs text-[#646B78]">
                  Reviewed {article.dateReviewed} · ADXverse Editorial Desk
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-light text-white sm:text-3xl">
                {article.title}
              </h2>

              <p className="mt-4 max-w-4xl text-base leading-[1.72] text-[#D4D8E0]">
                {article.directAnswer}
              </p>

              <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#939AA6]">
                    Key points
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#C8CCD4]">
                    {article.keyPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#939AA6]">
                    Practical considerations
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#939AA6]">
                    {article.considerations.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/35" aria-hidden />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {article.division !== "group" && (
                <div className="mt-6">
                  <Link
                    href={`/businesses/${article.division}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E7C96D] hover:text-white"
                  >
                    <span>Explore {article.divisionLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
