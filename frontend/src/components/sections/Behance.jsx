import React from "react";
import { PROFILE, BEHANCE_CATEGORIES } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/About";
import { useRevealAll } from "@/hooks/useReveal";
import { ArrowUpRight } from "lucide-react";

export default function Behance() {
  useRevealAll();
  return (
    <section
      data-testid="behance-section"
      id="behance"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(06)" label="BEHANCE" />

      <div className="grid grid-cols-12 gap-6 mt-8 items-end">
        <div className="col-span-12 lg:col-span-8">
          <h2
            data-reveal
            className="rise headline text-[clamp(40px,6vw,84px)] max-w-[16ch]"
          >
            Explore my full <em>design universe.</em>
          </h2>
          <p
            data-reveal
            className="rise mt-6 text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-xl"
          >
            Case studies, explorations, illustrations, and process work — the
            full library of my design craft lives on Behance.
          </p>
          <a
            data-testid="behance-cta"
            href={PROFILE.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            View Behance Portfolio <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="border-t border-[color:var(--line-strong)]">
            {BEHANCE_CATEGORIES.map((b) => (
              <a
                key={b.title}
                href={PROFILE.behance}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                className="rise flex items-center justify-between py-4 border-b border-[color:var(--line)] group"
              >
                <span className="font-serif text-[22px] leading-none text-[color:var(--ink)]">
                  {b.title}
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase inline-flex items-center gap-2 transition-transform duration-500 group-hover:-translate-x-1">
                  EXPLORE
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
