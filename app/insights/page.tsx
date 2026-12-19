import { INSIGHTS } from "@/content/insights";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { InsightsFilterGrid } from "@/components/insights/InsightsFilterGrid";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Insights & Practical Guides | ADXverse",
  description:
    "Direct, practical guides across AI automation, SEO/AEO/GEO, software engineering, commercial signage and interior planning from the five ADXverse divisions.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-[#0D0D0D] text-white">
        <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
            ]}
          />
          <p className="mt-8 font-display text-xs uppercase tracking-[0.24em] text-[#E7C96D]">
            Knowledge &amp; Editorial
          </p>
          <h1 className="text-hero-gradient mt-4 max-w-3xl text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Direct answers to real business and execution questions.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.72] text-[#C5C5C5]">
            Focused editorial guides written around genuine buyer decisions—no
            filler articles or inflated keyword spam.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F3EF] text-[#141518]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
          <InsightsFilterGrid articles={INSIGHTS} />
        </div>
      </section>
    </div>
  );
}
