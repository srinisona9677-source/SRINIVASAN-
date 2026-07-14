import React from "react";
import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/About";
import { useRevealAll } from "@/hooks/useReveal";
import { ArrowUpRight } from "lucide-react";

export default function Work() {
  useRevealAll();
  return (
    <section
      data-testid="work-section"
      id="projects"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(03)" label="SELECTED WORK" side="04 CASES · 2025" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-7">
          <h2
            data-reveal
            className="rise headline text-[clamp(40px,6vw,84px)] max-w-[15ch]"
          >
            Four stories. <em>One design language.</em>
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 self-end">
          <p
            data-reveal
            className="rise text-[15px] leading-[1.6] text-[color:var(--ink-soft)] max-w-md"
          >
            Product concepts spanning spatial computing, healthcare, fintech and
            AI — each one shaped by research, systems and craft.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 lg:gap-10 mt-16">
        {CASE_STUDIES.map((c, idx) => (
          <CaseCard key={c.slug} c={c} idx={idx} />
        ))}
      </div>
    </section>
  );
}

function CaseCard({ c, idx }) {
  const isLeft = idx % 2 === 0;
  return (
    <Link
      to={`/case/${c.slug}`}
      data-reveal
      data-testid={`work-card-${c.slug}`}
      className={`rise case-card group col-span-12 md:col-span-6 ${
        isLeft ? "md:mt-0" : "md:mt-16 lg:mt-24"
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--bg-warm)] rounded-[2px]">
        <img src={c.hero} alt={c.title} className="img-cover" loading="lazy" />
        <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 -80px 120px rgba(0,0,0,0.35)" }} />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/95">
            {c.number} / 04 · {c.year}
          </span>
          <div className="flex flex-wrap gap-1 justify-end">
            {c.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/95 border border-white/40 rounded-full px-2 py-[3px] backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-white text-[color:var(--ink)] flex items-center justify-center transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
          <ArrowUpRight size={18} />
        </div>
      </div>

      <div className="pt-4 flex items-start justify-between gap-6">
        <div>
          <div className="eyebrow-ink">
            CASE STUDY {c.number} · {c.role}
          </div>
          <h3 className="font-serif text-[36px] md:text-[44px] leading-[1.05] mt-2 text-[color:var(--ink)]">
            {c.title}
          </h3>
          <p className="mt-1 text-[15px] leading-[1.55] text-[color:var(--ink-soft)] max-w-md">
            {c.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-4 text-[14px] leading-[1.55] text-[color:var(--ink-soft)] max-w-lg">
        {c.intro}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {c.keyFeatureBadges.map((k) => (
          <span key={k} className="chip">
            {k}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 link-underline font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--ink)]">
        VIEW CASE <ArrowUpRight size={14} />
      </div>
    </Link>
  );
}
