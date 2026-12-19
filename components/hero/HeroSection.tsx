"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUpRight, MessageSquareText, Mouse } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";
import { WebGLErrorBoundary, isWebGLAvailable } from "@/components/three/WebGLErrorBoundary";
import { ADXVERSE } from "@/lib/site";
import { trackEvent } from "@/lib/analytics/events";

const HeroOrbitalCanvas = dynamic(
  () => import("@/components/three/HeroOrbitalCanvas"),
  { ssr: false },
);

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pointerNorm, setPointerNorm] = useState({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [enable3D, setEnable3D] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);

    // Defer 3D orbital enhancement until after initial paint & only on larger screens with WebGL
    const timer = window.setTimeout(() => {
      if (
        !reducedMotion &&
        window.innerWidth >= 1024 &&
        isWebGLAvailable()
      ) {
        setEnable3D(true);
      }
    }, 350);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [reducedMotion]);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reducedMotion || !inView || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * -10, y: ny * -6 });
    setPointerNorm({ x: nx * 2, y: ny * 2 });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
    setPointerNorm({ x: 0, y: 0 });
  }

  function openAdxBot() {
    trackEvent("adx_bot_open", { cta_location: "hero", source_page: "/" });
    window.dispatchEvent(new CustomEvent("adx-bot:open"));
  }

  const activeDivision = DIVISIONS[activeIndex] ?? DIVISIONS[0];

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0D0D0D] pt-20 pb-5 sm:pt-22 lg:pb-6"
      aria-label="ADXverse Hero"
    >
      {/* Monumental Architectural Backdrop (instant LCP image) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`relative h-full w-full transition-transform duration-500 ease-out ${
            inView && !reducedMotion ? "hero-ambient-motion" : ""
          }`}
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `perspective(1400px) translate3d(${tilt.x}px, ${tilt.y}px, 0px) scale(1.04)`,
                }
          }
        >
          <Image
            src="/images/hero-architecture.jpg"
            alt="Monumental graphite, silver and gold interconnected architectural tower rising above a reflective stone bridge and mist"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-[68%_center]"
          />
        </div>

        {/* Contrast gradients ensuring WCAG AAA text contrast on left while preserving sunlit metallic spire */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(13,13,13,0.94) 0%, rgba(13,13,13,0.74) 35%, rgba(13,13,13,0.2) 66%, rgba(13,13,13,0.34) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,13,13,0.58) 0%, rgba(13,13,13,0.0) 28%, rgba(13,13,13,0.2) 66%, rgba(13,13,13,0.96) 100%)",
          }}
        />

        {/* Subtle SVG orbital wireframe fallback when WebGL is inactive */}
        {!enable3D && (
          <svg
            aria-hidden
            viewBox="0 0 1200 700"
            className="absolute right-[-6%] top-[6%] hidden h-[80%] w-[65%] opacity-[0.18] lg:block"
            fill="none"
          >
            <ellipse
              cx="680"
              cy="350"
              rx="420"
              ry="115"
              transform="rotate(-14 680 350)"
              stroke="url(#goldOrbit)"
              strokeWidth="0.9"
            />
            <ellipse
              cx="680"
              cy="350"
              rx="330"
              ry="88"
              transform="rotate(9 680 350)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.6"
              strokeDasharray="4 8"
            />
            <defs>
              <linearGradient id="goldOrbit" x1="260" y1="260" x2="1080" y2="430">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                <stop offset="45%" stopColor="#E7C96D" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {/* Progressive Three.js / React Three Fiber 3D orbital overlay on capable desktop viewports */}
        {enable3D && inView && (
          <div className="absolute inset-0 hidden lg:block">
            <WebGLErrorBoundary fallback={null}>
              <HeroOrbitalCanvas
                activeIndex={activeIndex}
                pointerX={pointerNorm.x}
                pointerY={pointerNorm.y}
              />
            </WebGLErrorBoundary>
          </div>
        )}
      </div>

      {/* Right vertical ecosystem index rail */}
      <aside
        aria-label="Division Index"
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3.5 rounded-full border border-white/10 bg-[#0D0D0D]/55 px-3 py-4 backdrop-blur-md xl:right-7 xl:flex"
      >
        {DIVISIONS.map((division, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={division.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Highlight ${division.name}`}
              aria-pressed={isActive}
              className="group flex items-center gap-2.5 font-display text-xs tracking-[0.16em] transition-colors"
            >
              <span
                className={
                  isActive
                    ? "font-semibold text-[#E7C96D]"
                    : "text-[#D4D8E0] group-hover:text-white"
                }
              >
                {division.index}
              </span>
              <span
                className={`h-[1.5px] transition-all duration-300 ${
                  isActive
                    ? "w-5 bg-[#D4AF37]"
                    : "w-2 bg-white/40 group-hover:w-4 group-hover:bg-white/80"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Main crawlable HTML hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-7 sm:px-8 lg:px-12 lg:py-8">
        <div className="max-w-2xl">
          <p className="font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#E7C96D] sm:text-xs">
            {ADXVERSE.shortDescriptor}
          </p>

          <h1 className="text-hero-gradient mt-4 text-[2.35rem] font-light leading-[1.06] tracking-[-0.025em] sm:text-[3.35rem] lg:text-[3.9rem]">
            Building Businesses.
            <br />
            Creating Technology.
            <br />
            Scaling Innovation.
          </h1>

          <p className="mt-4 max-w-xl text-[14.5px] leading-[1.65] text-[#C8CCD4] sm:text-[15.5px]">
            ADXverse is a multidisciplinary technology, creativity and
            engineering group built to solve real commercial problems, develop
            proprietary systems and operate five equally accountable business
            divisions.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/businesses"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_location: "hero_primary",
                  source_page: "/",
                })
              }
              className="inline-flex items-center gap-2 rounded-[4px] bg-white px-6 py-3 text-[13px] font-semibold text-[#0D0D0D] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all hover:bg-[#E7C96D]"
            >
              <span>Explore Our Businesses</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>

            <button
              type="button"
              onClick={openAdxBot}
              className="group inline-flex items-center gap-3 rounded-full py-1.5 pr-4 pl-1 text-[13px] font-medium text-[#E5E7EB] transition-colors hover:text-[#E7C96D]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/35 backdrop-blur-sm transition-colors group-hover:border-[#D4AF37]/80 group-hover:bg-[#D4AF37]/10">
                <MessageSquareText className="h-4 w-4" strokeWidth={1.7} aria-hidden />
              </span>
              <span>Ask ADX Bot</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 5-division frosted-glass deck anchored inside the viewport */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3"
          role="list"
          aria-label="ADXverse Business Divisions"
        >
          {DIVISIONS.map((division, idx) => {
            const isActive = idx === activeIndex;
            return (
              <Link
                key={division.slug}
                href={`/businesses/${division.slug}`}
                role="listitem"
                data-active={isActive ? "true" : "false"}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() =>
                  trackEvent("division_view", {
                    division: division.slug,
                    cta_location: "hero_deck",
                    source_page: "/",
                  })
                }
                className="glass-division-card group flex min-h-[120px] flex-col justify-between rounded-[6px] p-3.5 sm:p-4"
              >
                <div className="flex items-start justify-between">
                  <DivisionIcon
                    iconKey={division.iconKey}
                    className="h-5 w-5 text-[#E7C96D] transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="font-display text-[10px] tracking-[0.2em] text-[#A8AEB8]">
                    {division.index}
                  </span>
                </div>

                <div className="mt-3 flex items-end justify-between gap-2">
                  <div>
                    <h2 className="text-[15px] font-medium tracking-[-0.01em] text-white">
                      {division.name}
                    </h2>
                    <p className="mt-0.5 text-[11.5px] leading-[1.38] text-[#C5C5C5]">
                      {division.cardDescription}
                    </p>
                  </div>
                  <ArrowRight
                    className="mb-0.5 h-3.5 w-3.5 shrink-0 text-[#C5C5C5] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#E7C96D]"
                    aria-hidden
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom ecosystem chrome bar */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-4 pr-24 text-[10.5px] uppercase tracking-[0.2em] text-[#A8AEB8]">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-14 overflow-hidden bg-white/20">
              <span
                className="block h-full bg-[#D4AF37] transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / DIVISIONS.length) * 100}%` }}
              />
            </span>
            <span className="font-display text-[#E5E7EB]">
              {activeDivision.index} / 05
            </span>
            <span className="hidden sm:inline">
              The ADXverse Ecosystem — {activeDivision.name}
            </span>
          </div>

          <a
            href="#ecosystem-narrative"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <span>Scroll to Explore</span>
            <Mouse className="h-3.5 w-3.5 text-[#C5C5C5]" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
