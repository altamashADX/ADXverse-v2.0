"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";
import { WebGLErrorBoundary, isWebGLAvailable } from "@/components/three/WebGLErrorBoundary";
import { trackEvent } from "@/lib/analytics/events";

const DivisionMorphCanvas = dynamic(
  () => import("@/components/three/DivisionMorphCanvas"),
  { ssr: false },
);

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
const getReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServer = () => false;

export function DivisionStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [enable3D, setEnable3D] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEnable3D(isWebGLAvailable() && !reducedMotion);
          io.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  const active = DIVISIONS[activeIndex] ?? DIVISIONS[0];

  function handleActivate(idx: number) {
    setActiveIndex(idx);
    const d = DIVISIONS[idx];
    if (d) {
      trackEvent("division_view", {
        division: d.slug,
        cta_location: "division_stage",
        source_page: "/",
      });
    }
  }

  return (
    <section
      ref={sectionRef}
      id="divisions"
      className="relative overflow-hidden bg-[#070708] text-[#F2EFE9]"
    >
      {/* Full-bleed live morphing GLSL sculpture — seamless edge-to-edge canvas with low atmospheric opacity for razor-sharp text contrast */}
      {enable3D && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
        >
          <WebGLErrorBoundary fallback={null}>
            <DivisionMorphCanvas activeIndex={activeIndex} />
          </WebGLErrorBoundary>
        </div>
      )}

      {/* Subtle architectural dark veil ensuring every text row pops crisply */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,7,8,0.88) 0%, rgba(7,7,8,0.52) 48%, rgba(7,7,8,0.68) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-8 pb-14">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E7C96D]">
              (02) — The Ecosystem
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.8rem)] font-light leading-[0.98] tracking-[-0.035em] text-white">
              Five equal{" "}
              <span className="font-serif italic font-normal text-gold-gradient">
                divisions.
              </span>
              <br />
              One shared core.
            </h2>
          </div>

          <div className="max-w-xs font-mono text-[11px] leading-[1.7] tracking-[0.06em] text-[#9A9FA8]">
            Hover or select any discipline to morph the architecture and inspect
            scope. Every division carries equal strategic weight.
          </div>
        </div>

        {/* Monumental Edge-to-Edge Hairline Index Rows — ZERO card soup */}
        <div className="border-t border-white/15">
          {DIVISIONS.map((division, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={division.slug}
                data-active={isActive ? "true" : "false"}
                onMouseEnter={() => handleActivate(idx)}
                onFocus={() => handleActivate(idx)}
                className="division-row-line border-b border-white/15 transition-colors"
              >
                <Link
                  href={`/businesses/${division.slug}`}
                  data-cursor="ENTER"
                  className="group relative z-10 grid gap-4 py-7 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  {/* Monumental Index */}
                  <div className="flex items-baseline justify-between lg:col-span-2">
                    <span
                      className={`font-mono text-sm tracking-[0.2em] transition-colors duration-300 ${
                        isActive ? "text-[#E7C96D]" : "text-[#6D727D]"
                      }`}
                    >
                      /{division.index}
                    </span>
                    <ArrowUpRight
                      className={`h-5 w-5 transition-all duration-300 lg:hidden ${
                        isActive ? "text-[#E7C96D]" : "text-[#6D727D]"
                      }`}
                      aria-hidden
                    />
                  </div>

                  {/* Oversized Division Title */}
                  <div className="lg:col-span-5">
                    <h3
                      className={`font-display text-[clamp(2rem,4.2vw,3.9rem)] font-light leading-none tracking-[-0.035em] transition-all duration-300 ${
                        isActive
                          ? "translate-x-2 text-white"
                          : "text-[#C5C5C5]/70 group-hover:translate-x-2 group-hover:text-white"
                      }`}
                    >
                      {division.name}
                    </h3>
                  </div>

                  {/* Concise positioning + revealable capabilities */}
                  <div className="lg:col-span-4">
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                        isActive ? "text-[#E7C96D]" : "text-[#8C919C]"
                      }`}
                    >
                      {division.shortTagline}
                    </p>
                    <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.6] text-[#B8BEC9]">
                      {division.cardDescription}
                    </p>
                  </div>

                  {/* Desktop magnetic arrow */}
                  <div className="hidden justify-end lg:col-span-1 lg:flex">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "scale-105 border-[#D4AF37] bg-[#D4AF37] text-[#070708]"
                          : "border-white/20 text-white/70 group-hover:border-[#D4AF37] group-hover:text-[#E7C96D]"
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom Active Division Quick Readout */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9FA8]">
            <span className="text-[#E7C96D]">{active.name} Scope:</span>
            {active.subservices.map((sub) => (
              <span key={sub.slug} className="text-[#D4D8E0]">
                {sub.title}
              </span>
            ))}
          </div>
          <Link
            href="/businesses"
            data-cursor="COMPARE"
            className="link-sweep font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2EFE9] hover:text-[#E7C96D]"
          >
            <span>Compare all five divisions</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
