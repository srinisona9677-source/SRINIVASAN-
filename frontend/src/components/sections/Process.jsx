import React from "react";
import { PROCESS } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/About";
import { useRevealAll } from "@/hooks/useReveal";

export default function Process() {
  useRevealAll();
  return (
    <section
      data-testid="process-section"
      id="process"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(05)" label="DESIGN PROCESS" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-8">
          <h2
            data-reveal
            className="rise headline text-[clamp(40px,6vw,84px)] max-w-[16ch]"
          >
            From messy questions <em>to clear answers.</em>
          </h2>
        </div>
      </div>

      <div className="mt-14 border-t border-[color:var(--line-strong)]">
        {PROCESS.map((p, i) => (
          <ProcessRow key={p.step} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

function ProcessRow({ p, i }) {
  return (
    <div
      data-reveal
      data-testid={`process-row-${p.step}`}
      className="rise group grid grid-cols-12 gap-4 items-baseline py-7 border-b border-[color:var(--line)] transition-colors duration-500 hover:bg-[color:var(--bg-warm)] px-1"
    >
      <div className="col-span-2 md:col-span-1 label-mono">STEP {p.step}</div>
      <div className="col-span-10 md:col-span-4">
        <h3 className="font-serif text-[28px] md:text-[40px] leading-none text-[color:var(--ink)] transition-transform duration-700 group-hover:translate-x-2">
          {p.title}
        </h3>
      </div>
      <div className="col-span-12 md:col-span-6 md:col-start-7 text-[15px] leading-[1.6] text-[color:var(--ink-soft)] max-w-lg">
        {p.desc}
      </div>
      <div className="hidden md:block col-span-1 text-right font-mono text-[10px] tracking-[0.2em] uppercase text-[color:var(--muted)]">
        {String(i + 1).padStart(2, "0")}
      </div>
    </div>
  );
}
