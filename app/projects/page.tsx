import Link from "next/link";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CAPABILITY_BLUEPRINTS } from "@/content/projects";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Projects & Case Studies | ADXverse",
  description:
    "Explore ADXverse delivery blueprints across all five divisions. Verified client case studies are published strictly with client approval.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="bg-[#08090B] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]}
        />

        <div className="mt-10 max-w-3xl border-b border-white/10 pb-12">
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#E7C96D]">
            Projects &amp; Evidence
          </p>
          <h1 className="text-hero-gradient mt-4 text-4xl font-light leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Projects &amp; Delivery Blueprints
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#C8CCD4]">
            ADXverse publishes client names, project photographs and measured
            outcomes only after formal approval and verification. While project
            dossiers are cleared for publication, this page outlines how each
            division structures real project delivery.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-[#D4AF37]/25 bg-[#12100B] p-5 text-sm text-[#D4D8E0]">
          <div className="flex items-start gap-3">
            <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E7C96D]" aria-hidden />
            <p className="leading-relaxed">
              <strong className="font-medium text-white">Verification policy:</strong>{" "}
              No placeholder client names, fabricated testimonials or invented
              project metrics appear here. Request approved reference material
              directly through our{" "}
              <Link href="/contact" className="text-[#E7C96D] underline underline-offset-4 hover:text-white">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_BLUEPRINTS.map((bp) => (
            <article key={bp.id} className="surface-panel flex flex-col justify-between rounded-xl p-6 sm:p-7">
              <div>
                <p className="font-display text-[11px] uppercase tracking-[0.2em] text-[#E7C96D]">
                  {bp.divisionLabel}
                </p>
                <h2 className="mt-3 text-xl font-medium text-white">{bp.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8BEC9]">
                  {bp.summary}
                </p>
                <ul className="mt-5 space-y-2 text-xs text-[#939AA6]">
                  {bp.scopeOutline.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-[#7D8593]">Blueprint ready</span>
                <Link
                  href={`/businesses/${bp.division}`}
                  className="inline-flex items-center gap-1 font-medium text-[#E7C96D] hover:text-white"
                >
                  <span>Division</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
