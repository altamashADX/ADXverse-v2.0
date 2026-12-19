"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight, MessageSquareText } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";
import { WebGLErrorBoundary, isWebGLAvailable } from "@/components/three/WebGLErrorBoundary";
import { trackEvent } from "@/lib/analytics/events";

const AmbientParticlesCanvas = dynamic(
  () => import("@/components/three/AmbientParticlesCanvas"),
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
  const pointerRef = useRef({ x: 0, y: 0 });
  const bgRef = useRef<HTMLDivElement | null>(null);
  const [enableParticles, setEnableParticles] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );

  useEffect(() => {
    let rafId = 0;
    if (!reducedMotion && isWebGLAvailable()) {
      rafId = window.requestAnimationFrame(() => setEnableParticles(true));
    }

    const onScroll = () => {
      if (reducedMotion || !bgRef.current) return;
      const y = window.scrollY;
      const h = window.innerHeight || 1;
      const ratio = Math.min(Math.max(y / h, 0), 1.2);
      bgRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0) scale(${1.04 + ratio * 0.08})`;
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
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#070708] pt-24 pb-7"
      aria-label="ADXverse Hero"
    >
      {/* Monumental Full-Bleed Architectural World with Scroll Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="relative h-full w-full scale-[1.04] will-change-transform"
        >
          <Image
            src="/images/hero-architecture.jpg"
            alt="Monumental graphite, silver and gold interconnected architectural tower rising above a reflective stone bridge and mist"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_44%]"
          />
        </div>

        {/* Delicate Three.js floating golden dust motes */}
        {enableParticles && (
          <div className="absolute inset-0">
            <WebGLErrorBoundary fallback={null}>
              <AmbientParticlesCanvas pointerRef={pointerRef} />
            </WebGLErrorBoundary>
          </div>
        )}

        {/* Cinematic dark gradient vignette preserving razor-sharp left legibility while letting the golden spire breathe */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,7,8,0.92) 0%, rgba(7,7,8,0.68) 38%, rgba(7,7,8,0.12) 68%, rgba(7,7,8,0.34) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,7,8,0.58) 0%, rgba(7,7,8,0.06) 28%, rgba(7,7,8,0.18) 68%, rgba(7,7,8,0.96) 100%)",
          }}
        />
      </div>

      {/* Top Architectural Telemetry Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#E7C96D]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          <span>Technology · Creativity · Engineering</span>
        </div>
        <span className="hidden font-mono text-[10.5px] tracking-[0.2em] text-[#C5C5C5]/80 md:inline">
          22.5726° N, 88.3639° E — KOLKATA
        </span>
      </div>

      {/* Center Monumental Mixed Grotesk + Serif Headline */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1600px] flex-col justify-center px-6 py-10 sm:px-10 lg:px-14">
        <h1 className="max-w-[13ch] font-display text-[clamp(3rem,7.2vw,6.7rem)] font-light leading-[0.95] tracking-[-0.045em] text-[#F5F3EE] drop-shadow-[0_12px_38px_rgba(0,0,0,0.45)]">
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

        <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#DDE1E8] sm:text-[16px]">
          Five independent, equal-authority divisions engineered to solve real
          commercial problems—from AI automation and digital flagships to
          physical signage, fabrication and landmark interiors.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/contact"
            data-cursor="BUILD"
            onClick={() =>
              trackEvent("cta_click", {
                cta_location: "hero_primary",
                source_page: "/",
              })
            }
            className="group inline-flex items-center gap-3 rounded-full bg-[#F5F3EE] px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#070708] shadow-[0_16px_42px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-[#D4AF37]"
          >
            <span>Start a Project</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>

          <a
            href="#configurator"
            className="rounded-full border border-white/30 bg-black/30 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:text-[#F2DA83]"
          >
            Find Your Solution
          </a>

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

      {/* Sleek Glassmorphic Architectural Command Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pr-28 sm:px-10 sm:pr-32 lg:px-14 lg:pr-36">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 backdrop-blur-[2px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {DIVISIONS.map((d) => (
              <Link
                key={d.slug}
                href={`/businesses/${d.slug}`}
                data-cursor="ENTER"
                className="group inline-flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#DDE1E8] transition-colors hover:text-[#F2DA83]"
              >
                <span className="text-[#D4AF37]/85">{d.index}</span>
                <span>{d.name.replace("ADX ", "")}</span>
              </Link>
            ))}
          </div>

          <a
            href="#showcase"
            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E5E7EB] transition-colors hover:text-[#E7C96D]"
          >
            <span>Explore Work</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
