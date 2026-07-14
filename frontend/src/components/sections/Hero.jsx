import React from "react";
import { PROFILE, STATS, MARQUEE_WORDS } from "@/data/portfolio";
import { ArrowUpRight, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      id="top"
      className="relative pt-24 pb-6 lg:pt-32 lg:pb-10 site-container"
    >
      {/* Top meta */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-6 border-b border-[color:var(--line)]">
        {[
          { l: "Role", v: PROFILE.role },
          { l: "Based", v: PROFILE.based },
          { l: "Craft", v: PROFILE.craft },
          { l: "State", v: PROFILE.state, badge: true },
        ].map((it) => (
          <div key={it.l} className="flex flex-col gap-1">
            <span className="eyebrow">{it.l}</span>
            <span
              className={`font-mono text-[13px] tracking-[0.02em] text-[color:var(--ink)] flex items-center gap-2 ${
                it.badge ? "" : ""
              }`}
            >
              {it.badge && <span className="pulse-dot" />} {it.v}
            </span>
          </div>
        ))}
      </div>

      {/* Tagline */}
      <div className="flex items-center justify-between pt-4 pb-6">
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--muted)]">
          <span>{PROFILE.tagline}</span>
          <span className="hidden md:inline text-[color:var(--ink)]">— 88%</span>
        </div>
        <div className="hidden md:flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase">
          <span className="pulse-dot" />
          <span>AVAILABLE FOR OPPORTUNITIES · 2026</span>
        </div>
      </div>

      {/* Big name + portrait */}
      <div className="grid grid-cols-12 gap-6 lg:gap-10">
        {/* left – headline */}
        <div className="col-span-12 lg:col-span-8 flex flex-col justify-between">
          <div>
            <p className="font-serif italic text-[18px] md:text-[22px] text-[color:var(--muted)] mb-6">
              Hi, I&apos;m
            </p>
            <h1
              data-testid="hero-name"
              className="display text-[clamp(64px,15vw,240px)] leading-[0.86] text-[color:var(--ink)]"
              style={{ letterSpacing: "-0.035em" }}
            >
              {PROFILE.firstName}
              <br />
              <span className="italic text-[color:var(--muted)]">{PROFILE.lastName}</span>
            </h1>

            <p className="max-w-xl mt-10 text-[15px] leading-[1.6] text-[color:var(--ink-soft)]">
              {PROFILE.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                data-testid="hero-cta-projects"
                href="#projects"
                className="btn-primary"
              >
                View Projects <ArrowDown size={14} />
              </a>
              <a
                data-testid="hero-cta-resume"
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Download Resume <ArrowUpRight size={14} />
              </a>
              <a
                data-testid="hero-cta-contact"
                href="#contact"
                className="btn-ghost"
              >
                Contact Me <ArrowDown size={14} />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-8 border-t border-[color:var(--line)]">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-[44px] md:text-[56px] leading-none text-[color:var(--ink)]">
                  {s.value}
                </div>
                <div className="eyebrow mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* right – portrait */}
        <div className="col-span-12 lg:col-span-4">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[color:var(--bg-cream)] rounded-[2px] grain">
            <img
              data-testid="hero-portrait"
              src={PROFILE.portrait}
              alt="Srinivasan S — portrait"
              className="img-cover"
              loading="eager"
            />
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/90 mix-blend-difference">
                PORTRAIT / &apos;2601 / 01
              </span>
              <span className="flex items-center gap-1 font-mono text-[10px] tracking-[0.22em] uppercase text-white/90 mix-blend-difference">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
                LIVE
              </span>
            </div>
          </div>

          {/* Meta card */}
          <div className="mt-4 border border-[color:var(--line)] rounded-[2px] bg-[color:var(--bg-warm)]">
            <MetaRow label="Role" value="Product Designer" />
            <MetaRow label="Based in" value="Chennai, India" />
            <MetaRow label="Craft" value="UI/UX" last />
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-16 lg:mt-24 -mx-6 lg:-mx-[72px] border-y border-[color:var(--line)] py-6 relative">
        <div className="marquee">
          <div className="marquee-track font-serif text-[36px] md:text-[56px] leading-none text-[color:var(--ink)] italic">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                {w}
                <span className="text-[color:var(--accent)] not-italic font-sans text-[24px]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6">
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[color:var(--muted)]">
          SCROLL TO EXPLORE
        </span>
        <ArrowDown className="animate-bounce text-[color:var(--muted)]" size={16} />
      </div>
    </section>
  );
}

function MetaRow({ label, value, last }) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-3 ${
        last ? "" : "border-b border-[color:var(--line)]"
      }`}
    >
      <span className="eyebrow">{label}</span>
      <span className="font-mono text-[11px] tracking-[0.02em] uppercase text-[color:var(--ink)]">
        {value}
      </span>
    </div>
  );
}
