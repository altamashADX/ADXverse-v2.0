"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight, MessageSquareText } from "lucide-react";
import { WebGLErrorBoundary, isWebGLAvailable } from "@/components/three/WebGLErrorBoundary";
import { trackEvent } from "@/lib/analytics/events";

const HeroMonolithCanvas = dynamic(
  () => import("@/components/three/HeroMonolithCanvas"),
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

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [enable3D, setEnable3D] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );

  useEffect(() => {
    let rafId = 0;
    if (!reducedMotion && isWebGLAvailable()) {
      rafId = window.requestAnimationFrame(() => setEnable3D(true));
    }

    const onScroll = () => {
      const h = window.innerHeight || 1;
      scrollRef.current = Math.min(Math.max(window.scrollY / h, 0), 1.4);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  function openAdxBot() {
    trackEvent("adx_bot_open", { cta_location: "hero", source_page: "/" });
    window.dispatchEvent(new CustomEvent("adx-bot:open"));
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#070708] pt-24 pb-8"
      aria-label="ADXverse Hero"
    >
      {/* Monumental Ambient Fallback Sheen (instant LCP before WebGL mounts) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 58% at 72% 48%, rgba(212,175,55,0.13) 0%, rgba(42,42,48,0.28) 38%, rgba(7,7,8,0.96) 78%)",
        }}
      />

      {/* Full-bleed Custom GLSL Liquid-Obsidian & Gold-Fresnel Sculpture */}
      {enable3D && (
        <div className="pointer-events-none absolute inset-0">
          <WebGLErrorBoundary fallback={null}>
            <HeroMonolithCanvas pointerRef={pointerRef} scrollRef={scrollRef} />
          </WebGLErrorBoundary>
        </div>
      )}

      {/* Subtle architectural vignette preserving razor-sharp left-aligned typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,7,8,0.88) 0%, rgba(7,7,8,0.45) 45%, rgba(7,7,8,0.08) 78%, rgba(7,7,8,0.35) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,8,0.5) 0%, transparent 25%, transparent 74%, #070708 100%)",
        }}
      />

      {/* Top Architectural Telemetry Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9A9FA8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          <span>Technology · Creativity · Engineering</span>
        </div>
        <span className="hidden font-mono text-[10.5px] tracking-[0.2em] text-[#787E8A] md:inline">
          22.5726° N, 88.3639° E — KOLKATA
        </span>
      </div>

      {/* Monumental Mixed Grotesk + Serif Editorial Display Headline */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1600px] flex-col justify-center px-6 py-12 sm:px-10 lg:px-14">
        <h1 className="max-w-[14ch] font-display text-[clamp(3.15rem,7.8vw,7.4rem)] font-light leading-[0.94] tracking-[-0.045em] text-[#F5F3EE]">
          Building{" "}
          <span className="font-serif italic font-normal tracking-[-0.02em] text-gold-gradient">
            Businesses.
          </span>
          <br />
          Creating{" "}
          <span className="font-serif italic font-normal tracking-[-0.02em] text-white">
            Technology.
          </span>
          <br />
          Scaling{" "}
          <span className="font-serif italic font-normal tracking-[-0.02em] text-hero-gradient">
            Innovation.
          </span>
        </h1>

        <div className="mt-10 max-w-2xl border-t border-white/12 pt-7">
          <p className="text-[14.5px] leading-[1.7] text-[#C5C5C5] sm:text-[15.5px]">
            ADXverse is a multidisciplinary business ecosystem solving real
            commercial problems, building proprietary technology, and operating
            five equal-authority divisions from Kolkata to global markets.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link
              href="/businesses"
              data-cursor="EXPLORE"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_location: "hero_primary",
                  source_page: "/",
                })
              }
              className="group inline-flex items-center gap-3 rounded-full bg-[#F5F3EE] px-6 py-3.5 text-[12.5px] font-semibold tracking-[0.04em] text-[#070708] transition-all duration-300 hover:bg-[#D4AF37]"
            >
              <span>Enter Ecosystem</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Link>

            <button
              type="button"
              onClick={openAdxBot}
              className="link-sweep font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2EFE9] hover:text-[#E7C96D]"
            >
              <MessageSquareText className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden />
              <span>Ask ADX Bot</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Editorial Chrome Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 pr-32 sm:px-10 sm:pr-36 lg:px-14 lg:pr-40">
        <div className="flex items-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8E939E]">
          <span>05 Equal Divisions</span>
          <span className="hidden h-3 w-[1px] bg-white/15 sm:inline-block" />
          <span className="hidden sm:inline">
            AI · Growth · Digital · Nexus · Studios
          </span>
        </div>

        <a
          href="#manifesto"
          className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C5C5C5] transition-colors hover:text-[#E7C96D]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden />
        </a>
      </div>
    </section>
  );
}
