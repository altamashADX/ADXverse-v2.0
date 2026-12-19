import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";

const SHOWCASE_IMAGES: Record<string, string> = {
  "adx-ai": "/images/division-ai.jpg",
  "adx-growth": "/images/division-growth.jpg",
  "adx-digital": "/images/division-digital.jpg",
  "adx-nexus": "/images/division-nexus.jpg",
  "adx-studios": "/images/division-studios.jpg",
};

export function VisualShowcaseReel() {
  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-[#0D0D0F] text-[#F2EFE9]"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <div className="max-w-3xl">
            <p className="font-serif text-lg italic text-[#E7C96D]">
              Visual Direction
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              Craft across{" "}
              <span className="font-serif font-normal italic text-gold-gradient">
                digital &amp; physical
              </span>{" "}
              worlds.
            </h2>
          </div>
          <p className="max-w-xs text-[13.5px] font-light leading-[1.7] text-[#9A9FA8]">
            Five curated division concept studies — verified client photography
            replaces slots upon approval.
          </p>
        </div>

        {/* Asymmetric Bento Magazine Grid — ZERO generic SaaS boxes */}
        <div className="grid gap-5 md:grid-cols-12">
          {DIVISIONS.map((d, i) => {
            const spanClass =
              i === 0
                ? "md:col-span-7 aspect-[16/10] md:aspect-auto md:h-[400px]"
                : i === 1
                  ? "md:col-span-5 aspect-[16/10] md:aspect-auto md:h-[400px]"
                  : "md:col-span-4 aspect-[4/3] md:aspect-auto md:h-[295px]";

            return (
              <Link
                key={d.slug}
                href={`/businesses/${d.slug}`}
                data-cursor="VIEW"
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#141518] ${spanClass}`}
              >
                <Image
                  src={SHOWCASE_IMAGES[d.slug] ?? "/images/division-ai.jpg"}
                  alt={`${d.name} architectural concept visual study`}
                  fill
                  sizes={
                    i < 2
                      ? "(max-width: 768px) 100vw, 58vw"
                      : "(max-width: 768px) 100vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7,7,8,0.08) 0%, rgba(7,7,8,0.28) 55%, rgba(7,7,8,0.88) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-[12px] font-medium tabular-nums text-white/85">
                  <span>{d.index}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/35 backdrop-blur-sm transition-colors group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#070708]">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="font-serif text-[14.5px] italic text-[#F2DA83]">
                    {d.shortTagline}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                    {d.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
