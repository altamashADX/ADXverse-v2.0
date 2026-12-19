"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CapabilityBlueprint } from "@/content/projects";
import { DIVISIONS } from "@/content/divisions";

export function ProjectsFilterGrid({
  blueprints,
}: {
  blueprints: CapabilityBlueprint[];
}) {
  const [selected, setSelected] = useState<string>("all");

  const filtered =
    selected === "all"
      ? blueprints
      : blueprints.filter((bp) => bp.division === selected);

  return (
    <div>
      {/* Division Filter Bar */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter delivery blueprints by division"
      >
        <button
          type="button"
          onClick={() => setSelected("all")}
          aria-pressed={selected === "all"}
          className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
            selected === "all"
              ? "bg-[#0D0D0D] text-white"
              : "border border-[#141518]/15 bg-white text-[#4B5059] hover:border-[#8A6B13] hover:text-[#141518]"
          }`}
        >
          All Divisions ({blueprints.length})
        </button>
        {DIVISIONS.map((d) => {
          const active = selected === d.slug;
          return (
            <button
              key={d.slug}
              type="button"
              onClick={() => setSelected(d.slug)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#0D0D0D] text-white"
                  : "border border-[#141518]/15 bg-white text-[#4B5059] hover:border-[#8A6B13] hover:text-[#141518]"
              }`}
            >
              {d.name}
            </button>
          );
        })}
      </div>

      {/* Filtered Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((bp) => (
          <Link
            key={bp.id}
            href={`/projects/${bp.slug}`}
            className="surface-light group flex flex-col justify-between rounded-xl p-7"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-display text-[10.5px] uppercase tracking-[0.18em]">
                <span className="text-[#8A6B13]">{bp.divisionLabel}</span>
                <span className="text-[#666C77]">{bp.industryLabel}</span>
              </div>
              <h2 className="mt-4 text-xl font-medium text-[#141518] group-hover:text-[#8A6B13]">
                {bp.title}
              </h2>
              <p className="mt-3 text-sm leading-[1.68] text-[#4B5059]">
                {bp.summary}
              </p>

              <ul className="mt-5 space-y-1.5 border-t border-[#141518]/8 pt-4 text-xs text-[#4B5059]">
                {bp.scopeOutline.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#8A6B13]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#141518]/8 pt-4 text-xs">
              <span className="text-[#666C77]">Approval pending</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#141518] group-hover:text-[#8A6B13]">
                <span>Inspect Blueprint</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
