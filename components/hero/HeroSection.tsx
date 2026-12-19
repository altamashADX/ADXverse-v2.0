"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUpRight, MessageSquareText, Mouse } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";
import { trackEvent } from "@/lib/analytics/events";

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
  const [inView, setInView] = useState(true);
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
    return () => observer.disconnect();
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reducedMotion || !inView || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * -10, y: ny * -6 });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#08090B] pt-24 pb-7 sm:pt-28 lg:pb-8"
      aria-label="ADXverse Hero"
    >
      {/* Progressive 3D architectural backdrop — static priority image enhanced subtly on capable devices */}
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
            alt="Monumental graphite, silver and gold architectural tower rising above a reflective stone bridge and mist"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-[68%_center]"
          />
        </div>

        {/* Contrast gradients for razor-sharp HTML legibility without muting the glowing gold tower */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,9,11,0.92) 0%, rgba(8,9,11,0.72) 34%, rgba(8,9,11,0.18) 66%, rgba(8,9,11,0.34) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,9,11,0.52) 0%, rgba(8,9,11,0.0) 28%, rgba(8,9,11,0.22) 68%, rgba(8,9,11,0.95) 100%)",
          }}
        />

        {/* Restrained architectural orbital wireframe hairline for subtle depth */}
        <svg
          aria-hidden
          viewBox="0 0 1200 700"
          className="absolute right-[-6%] top-[6%] hidden h-[80%] w-[65%] opacity-[0.14] lg:block"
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
      </div>

      {/* Right vertical ecosystem index rail */}
      <aside
        aria-label="Division Index"
        className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-4 xl:right-8 xl:flex"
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
              className="group flex items-center gap-3 font-display text-xs tracking-[0.16em] transition-colors"
            >
              <span
                className={
                  isActive
                    ? "font-medium text-white"
                    : "text-[#8C93A0] group-hover:text-white"
                }
              >
                {division.index}
              </span>
              <span
                className={`h-[1.5px] transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#D4AF37]"
                    : "w-2 bg-white/25 group-hover:w-4 group-hover:bg-white/60"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Main crawlable HTML hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="max-w-2xl">
          <p className="font-display text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8CCD4] sm:text-xs">
            Technology
            <span className="mx-3 text-[#D4AF37]/80">/</span>
            Creativity
            <span className="mx-3 text-[#D4AF37]/80">/</span>
            Engineering
          </p>

          <h1 className="text-hero-gradient mt-6 text-[2.5rem] font-light leading-[1.06] tracking-[-0.025em] sm:text-[3.75rem] lg:text-[4.35rem]">
            A Technology,
            <br />
            Creativity and
            <br />
            Engineering Group.
          </h1>

          <p className="mt-6 max-w-lg text-[15px] leading-[1.68] text-[#C8CCD4] sm:text-[16.5px]">
            ADXverse brings technology, creativity and engineering together to
            help businesses build stronger brands, smarter systems and
            meaningful experiences across five connected divisions.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/businesses"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_location: "hero_primary",
                  source_page: "/",
                })
              }
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#F5F6F8] px-6 py-3.5 text-[13.5px] font-semibold text-[#0A0C0F] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all hover:bg-white hover:shadow-[0_12px_36px_rgba(212,175,55,0.18)]"
            >
              <span>Explore Our Businesses</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>

            <button
              type="button"
              onClick={openAdxBot}
              className="group inline-flex items-center gap-3 rounded-full py-2 pr-4 pl-1 text-[13.5px] font-medium text-[#E5E7EB] transition-colors hover:text-[#E7C96D]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-sm transition-colors group-hover:border-[#D4AF37]/80 group-hover:bg-[#D4AF37]/10">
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
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3.5"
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
                className="glass-division-card group flex min-h-[144px] flex-col justify-between rounded-[6px] p-4 sm:p-5"
              >
                <div className="flex items-start justify-between">
                  <DivisionIcon
                    iconKey={division.iconKey}
                    className="h-6 w-6 text-[#E7C96D] transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="font-display text-[10px] tracking-[0.2em] text-[#7D8593]">
                    {division.index}
                  </span>
                </div>

                <div className="mt-5 flex items-end justify-between gap-2">
                  <div>
                    <h2 className="text-[16px] font-medium tracking-[-0.01em] text-white">
                      {division.name}
                    </h2>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#B8BEC9]">
                      {division.cardDescription}
                    </p>
                  </div>
                  <ArrowRight
                    className="mb-0.5 h-4 w-4 shrink-0 text-[#C8CCD4] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#E7C96D]"
                    aria-hidden
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom ecosystem chrome bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-[#939AA6]">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-14 overflow-hidden bg-white/20">
              <span
                className="block h-full bg-[#D4AF37] transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / DIVISIONS.length) * 100}%` }}
              />
            </span>
            <span className="font-display text-[#D4D8E0]">
              {activeDivision.index} / 05
            </span>
            <span className="hidden sm:inline">
              The ADXverse Ecosystem — {activeDivision.name}
            </span>
          </div>

          <a
            href="#ecosystem-overview"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <span>Scroll to Explore</span>
            <Mouse className="h-3.5 w-3.5 text-[#C8CCD4]" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
