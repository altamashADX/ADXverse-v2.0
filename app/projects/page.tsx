import { CAPABILITY_BLUEPRINTS } from "@/content/projects";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Projects & Delivery Blueprints | ADXverse",
  description:
    "Explore ADXverse delivery blueprints across AI automation, growth, software engineering, signage fabrication and spatial design. Verified client case studies are published strictly with approval.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-[#0D0D0D] text-white">
        <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
            ]}
          />
          <p className="mt-8 font-display text-xs uppercase tracking-[0.24em] text-[#E7C96D]">
            Portfolio Architecture &amp; Delivery Blueprints
          </p>
          <h1 className="text-hero-gradient mt-4 max-w-3xl text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            How every division plans, builds and hands over real work.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.72] text-[#C5C5C5]">
            Integrity policy: ADXverse does not publish fabricated case studies,
            unverified metrics or unauthorised client logos. Until individual
            client permissions are signed off, this archive documents our active
            delivery blueprints across all five divisions.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F3EF] text-[#141518]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
          <ProjectsFilterGrid blueprints={CAPABILITY_BLUEPRINTS} />
        </div>
      </section>
    </div>
  );
}
