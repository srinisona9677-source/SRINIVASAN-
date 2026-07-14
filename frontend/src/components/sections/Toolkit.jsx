import React from "react";
import { TOOLKIT } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/About";
import { useRevealAll } from "@/hooks/useReveal";

export default function Toolkit() {
  useRevealAll();
  return (
    <section
      data-testid="toolkit-section"
      id="toolkit"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(03)" label="TOOLKIT" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-7">
          <h2
            data-reveal
            className="rise headline text-[clamp(40px,6vw,84px)] max-w-[16ch]"
          >
            Skills & tools <em>I design with.</em>
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 self-end">
          <p
            data-reveal
            className="rise text-[15px] leading-[1.6] text-[color:var(--ink-soft)] max-w-md"
          >
            A curated set of the design, research, and collaboration tools I
            rely on to ship polished, evidence-based work.
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-6">
        {TOOLKIT.map((g) => (
          <div
            key={g.group}
            data-reveal
            data-testid={`toolkit-group-${g.group}`}
            className="rise col-span-12 md:col-span-6 lg:col-span-4 border-t border-[color:var(--line-strong)] pt-4 group"
          >
            <div className="label-mono">{g.group}</div>
            <div className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="inline-block px-3 py-1.5 border border-[color:var(--line-strong)] rounded-full text-[13px] font-mono text-[color:var(--ink)] transition-colors duration-300 hover:bg-[color:var(--ink)] hover:text-[color:var(--bg)]"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
