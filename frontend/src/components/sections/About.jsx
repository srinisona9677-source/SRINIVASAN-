import React from "react";
import { PROFILE, STATS } from "@/data/portfolio";
import { useRevealAll } from "@/hooks/useReveal";

const PILLS = ["Research Driven", "Design Thinking", "Interaction", "Systems"];

export default function About() {
  useRevealAll();
  return (
    <section
      data-testid="about-section"
      id="about"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(01)" label="ABOUT" />

      <div className="grid grid-cols-12 gap-6 lg:gap-10 mt-10">
        <div className="col-span-12 lg:col-span-7">
          <h2
            data-reveal
            className="headline rise text-[clamp(40px,6vw,84px)] max-w-[16ch]"
          >
            Design is not just how it looks —{" "}
            <em>it&apos;s how it works.</em>
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6 pt-6 lg:pt-10">
          {PROFILE.aboutBody.map((p, i) => (
            <p
              key={i}
              data-reveal
              className="rise text-[15px] leading-[1.65] text-[color:var(--ink-soft)]"
            >
              {p}
            </p>
          ))}

          <div className="flex flex-wrap gap-2 mt-2">
            {PILLS.map((p) => (
              <span key={p} className="chip">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-[color:var(--line)]">
        {STATS.map((s) => (
          <div key={s.label} data-reveal className="rise">
            <div className="font-serif text-[44px] md:text-[64px] leading-none text-[color:var(--ink)]">
              {s.value}
            </div>
            <div className="eyebrow mt-2">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SectionHeader({ num, label, side }) {
  return (
    <div className="flex items-center justify-between">
      <div className="section-tag">
        <span className="num">{num}</span>
        <span>{label}</span>
      </div>
      {side && <div className="eyebrow">{side}</div>}
    </div>
  );
}
