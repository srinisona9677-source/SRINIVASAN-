import React from "react";
import { PRACTICE } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/About";
import { useRevealAll } from "@/hooks/useReveal";
import { ArrowUpRight } from "lucide-react";

export default function Practice() {
  useRevealAll();
  return (
    <section
      data-testid="practice-section"
      id="practice"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(04)" label="PRACTICE WORK" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-7">
          <h2
            data-reveal
            className="rise headline text-[clamp(40px,6vw,84px)] max-w-[15ch]"
          >
            Play, iterate, <em>experiment.</em>
          </h2>
        </div>
      </div>

      <div className="mt-14 -mx-6 lg:-mx-[72px] overflow-x-auto no-scrollbar">
        <div className="flex gap-6 lg:gap-8 px-6 lg:px-[72px] pb-4">
          {PRACTICE.map((p) => (
            <a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              data-testid={`practice-card-${p.title}`}
              className="rise group flex-shrink-0 w-[280px] md:w-[360px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--bg-warm)] rounded-[2px]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="img-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/95 bg-black/25 backdrop-blur px-2 py-1 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white text-[color:var(--ink)] flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <div className="pt-3">
                <div className="font-serif text-[24px] leading-none text-[color:var(--ink)]">
                  {p.title}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
