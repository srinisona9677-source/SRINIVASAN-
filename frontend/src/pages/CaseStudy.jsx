import React, { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { CASE_STUDIES, LEARNINGS, nextCase } from "@/data/portfolio";
import { useRevealAll } from "@/hooks/useReveal";
import { ArrowLeft, ArrowUpRight, ExternalLink, Quote } from "lucide-react";

export default function CaseStudy() {
  const { slug } = useParams();
  const c = CASE_STUDIES.find((x) => x.slug === slug);
  const nxt = c ? nextCase(slug) : null;
  useRevealAll();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (c) document.title = `${c.title} — Case Study · Srinivasan S.`;
  }, [slug, c]);

  if (!c) return <Navigate to="/" replace />;

  return (
    <main data-testid={`case-page-${c.slug}`} className="pt-20">
      {/* Back link */}
      <div className="site-container pb-6">
        <Link
          data-testid="case-back-link"
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--muted)] hover:text-[color:var(--ink)] transition-colors"
        >
          <ArrowLeft size={14} /> Back to portfolio
        </Link>
      </div>

      {/* Header meta */}
      <section className="site-container pt-4">
        <div className="grid grid-cols-12 gap-6 border-b border-[color:var(--line)] pb-4">
          <div className="col-span-6 md:col-span-3 flex items-center gap-2 label-mono">
            <span className="text-[color:var(--ink)]">{c.category}</span>
            <span className="text-[color:var(--muted)]">/ {c.year}</span>
          </div>
          <div className="col-span-6 md:col-span-3 label-mono">CASE STUDY</div>
          <div className="col-span-12 md:col-span-6 md:text-right label-mono">
            CASE {c.number} / 04 · {c.role}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 mt-10">
          <div className="col-span-12 lg:col-span-8">
            <h1
              data-testid="case-title"
              className="display text-[clamp(52px,10vw,150px)]"
            >
              {c.title}
            </h1>
            <p className="mt-4 font-serif italic text-[22px] md:text-[28px] text-[color:var(--muted)] max-w-[26ch]">
              {c.subtitle}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-4 flex flex-col justify-end">
            <div className="grid grid-cols-3 gap-4">
              {c.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-serif text-[32px] md:text-[40px] leading-none text-[color:var(--ink)]">
                    {m.value}
                  </div>
                  <div className="eyebrow mt-2 leading-tight">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hero image */}
      <section className="site-container mt-14">
        <div
          data-reveal
          className="rise relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-[color:var(--bg-warm)] rounded-[2px]"
        >
          <img src={c.hero} alt={c.title} className="img-cover" loading="eager" />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/95">
              CASE {c.number} / 04
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/95">
              {c.role}
            </span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <Section num="01" label="OVERVIEW" title="The story">
        <div className="grid grid-cols-12 gap-8">
          <Block label="OVERVIEW" text={c.intro} />
          <Block label="PROBLEM" text={c.problem} />
          <Block label="SOLUTION" text={c.solution} />
        </div>
      </Section>

      {/* Research */}
      <Section num="02" label="RESEARCH" title="Understanding the user.">
        <div className="grid grid-cols-12 gap-8">
          {c.research.map((r) => (
            <div
              key={r.label}
              data-reveal
              className="rise col-span-12 md:col-span-4 border-t border-[color:var(--line-strong)] pt-4"
            >
              <div className="font-serif text-[64px] md:text-[80px] leading-none text-[color:var(--ink)]">
                {r.value}
              </div>
              <div className="mt-4 text-[14px] leading-[1.5] text-[color:var(--ink-soft)] max-w-[26ch]">
                {r.label}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Persona */}
      <Section num="03" label="PERSONA" title="Who I designed for.">
        <p
          data-reveal
          className="rise text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          A composite persona built from interviews and diary studies — the
          single user whose life this product must improve.
        </p>
        <div
          data-reveal
          className="rise grid grid-cols-12 gap-6 lg:gap-10 border border-[color:var(--line-strong)] rounded-[2px] p-6 md:p-10 bg-[color:var(--bg-warm)]"
        >
          <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-[color:var(--ink)] text-[color:var(--bg)] flex items-center justify-center font-serif text-[52px]">
              {c.persona.initial}
            </div>
            <div>
              <div className="font-serif text-[32px] md:text-[40px] leading-none text-[color:var(--ink)]">
                {c.persona.name}, <span className="text-[color:var(--muted)]">{c.persona.age}</span>
              </div>
              <div className="eyebrow mt-2">{c.persona.role}</div>
            </div>
            <div className="mt-2 flex items-start gap-2 font-serif italic text-[18px] md:text-[20px] leading-[1.35] text-[color:var(--ink)]">
              <Quote size={20} className="text-[color:var(--accent)] flex-shrink-0 mt-1" />
              &ldquo;{c.persona.quote}&rdquo;
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 flex flex-col gap-3">
            <div className="eyebrow-ink">GOALS</div>
            <ul className="flex flex-col gap-2">
              {c.persona.goals.map((g) => (
                <li
                  key={g}
                  className="text-[15px] leading-[1.5] text-[color:var(--ink-soft)] pl-4 relative before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[color:var(--ink)]"
                >
                  {g}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-4 flex flex-col gap-3">
            <div className="eyebrow-ink">FRUSTRATIONS</div>
            <ul className="flex flex-col gap-2">
              {c.persona.frustrations.map((f) => (
                <li
                  key={f}
                  className="text-[15px] leading-[1.5] text-[color:var(--ink-soft)] pl-4 relative before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[color:var(--accent)]"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Journey Map */}
      <Section num="04" label="JOURNEY MAP" title="From spark to success.">
        <p
          data-reveal
          className="rise text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          Emotional highs and lows across the user&apos;s end-to-end journey — the
          roadmap that guided every design decision.
        </p>
        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-[color:var(--line-strong)] hidden md:block" />
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-4">
            {c.journey.map((j) => (
              <div
                key={j.step}
                data-reveal
                className="rise relative flex flex-col items-start gap-3"
              >
                <div className="w-3 h-3 rounded-full bg-[color:var(--ink)] hidden md:block" />
                <div className="label-mono">
                  {j.step} · {j.phase}
                </div>
                <div className="font-serif text-[18px] md:text-[20px] leading-[1.25] text-[color:var(--ink)]">
                  {j.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Information Architecture */}
      <Section num="05" label="INFORMATION ARCHITECTURE" title="How it's organised.">
        <div className="grid grid-cols-12 gap-6">
          {c.ia.map((column, i) => (
            <div
              key={column.title}
              data-reveal
              className="rise col-span-6 md:col-span-3 border-t border-[color:var(--line-strong)] pt-4"
            >
              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[color:var(--muted)]">
                  0{i + 1}
                </span>
                <span className="eyebrow-ink">{column.title}</span>
              </div>
              <ul className="flex flex-col gap-2">
                {column.items.map((it) => (
                  <li
                    key={it}
                    className="text-[15px] text-[color:var(--ink-soft)] border-b border-[color:var(--line)] py-2"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Wireframes */}
      <Section num="06" label="WIREFRAMES" title="Skeletons before skin.">
        <p
          data-reveal
          className="rise text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          Low-fidelity screens focus attention on flow, hierarchy, and copy —
          not polish. This is where the product idea gets stress-tested.
        </p>
        <div className="grid grid-cols-12 gap-6">
          {c.wireframes.map((w) => (
            <div
              key={w.code}
              data-reveal
              className="rise col-span-12 md:col-span-6 lg:col-span-3"
            >
              <div className="relative aspect-[3/4] bg-[color:var(--bg-warm)] rounded-[2px] overflow-hidden border border-[color:var(--line)] group">
                <WireframeArt seed={w.code} accent={c.system.accentHex} />
                <div className="absolute top-2 left-2 font-mono text-[9px] tracking-[0.22em] uppercase text-[color:var(--muted)]">
                  {w.code}
                </div>
              </div>
              <div className="mt-3">
                <div className="font-serif text-[22px] leading-none text-[color:var(--ink)]">
                  {w.title}
                </div>
                <div className="mt-1 text-[13px] leading-[1.5] text-[color:var(--ink-soft)]">
                  {w.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Design System */}
      <Section num="07" label="DESIGN SYSTEM" title="A system built for scale.">
        <p
          data-reveal
          className="rise text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          Typography, colour, motion tokens and components — designed to stay
          consistent while allowing expressive moments where they matter.
        </p>
        <div className="grid grid-cols-12 gap-6">
          <div
            data-reveal
            className="rise col-span-12 md:col-span-4 border border-[color:var(--line-strong)] rounded-[2px] p-6"
          >
            <div className="eyebrow-ink">TYPE</div>
            <div className="mt-4 font-serif text-[120px] leading-none text-[color:var(--ink)]">
              Aa
            </div>
            <div className="mt-6 font-mono text-[12px] text-[color:var(--ink-soft)]">
              {c.system.typeface}
            </div>
          </div>

          <div
            data-reveal
            className="rise col-span-12 md:col-span-4 border border-[color:var(--line-strong)] rounded-[2px] p-6"
          >
            <div className="eyebrow-ink">ACCENT</div>
            <div
              className="mt-4 aspect-square rounded-[2px] w-full"
              style={{ background: c.system.accentHex }}
            />
            <div className="mt-4 font-mono text-[12px] text-[color:var(--ink)]">
              {c.system.accentHex}
            </div>
          </div>

          <div
            data-reveal
            className="rise col-span-12 md:col-span-4 border border-[color:var(--line-strong)] rounded-[2px] p-6"
          >
            <div className="eyebrow-ink">COLOR PALETTE</div>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {c.system.palette.map((hex, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div
                    className="w-full aspect-square rounded-[2px]"
                    style={{ background: hex }}
                  />
                  <div className="font-mono text-[9px] tracking-wider text-[color:var(--muted)]">
                    {hex}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            data-reveal
            className="rise col-span-12 border-t border-[color:var(--line-strong)] pt-4"
          >
            <div className="eyebrow-ink mb-4">COMPONENTS</div>
            <div className="flex flex-wrap gap-2">
              {c.system.components.map((cm) => (
                <span key={cm} className="chip">
                  {cm}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Key Features */}
      <Section num="08" label="KEY FEATURES" title="What makes it work.">
        <div className="grid grid-cols-12 gap-6">
          {c.features.map((f, i) => (
            <div
              key={f}
              data-reveal
              className="rise col-span-6 md:col-span-4 lg:col-span-3 border-t border-[color:var(--line-strong)] pt-4 group transition-colors duration-300 hover:bg-[color:var(--bg-warm)] px-1"
            >
              <div className="feature-no">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-2 font-serif text-[22px] leading-tight text-[color:var(--ink)]">
                {f}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Prototype */}
      <Section num="09" label="FINAL UI · LIVE PROTOTYPE" title="Feel it, don't just read it.">
        <div
          data-reveal
          className="rise relative rounded-[2px] border border-[color:var(--line-strong)] overflow-hidden bg-[color:var(--bg-warm)]"
          style={{ minHeight: 320 }}
        >
          <div className="p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="eyebrow">
                Interactive · Figma Live · Click inside to explore
              </div>
              <h3 className="mt-2 font-serif text-[36px] md:text-[48px] leading-none text-[color:var(--ink)]">
                {c.title} · Live
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={c.prototype.caseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Open Case Study <ExternalLink size={14} />
              </a>
              <a
                href={c.prototype.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Live Prototype <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <PrototypePreview accent={c.system.accentHex} />
        </div>
      </Section>

      {/* Learnings */}
      <Section num="10" label="LEARNINGS" title="What I learned along the way.">
        <div className="grid grid-cols-12 gap-6">
          {LEARNINGS.map((l, i) => (
            <div
              key={i}
              data-reveal
              className="rise col-span-12 md:col-span-6 border-t border-[color:var(--line-strong)] pt-6 flex items-start gap-4"
            >
              <span className="font-serif text-[36px] leading-none text-[color:var(--accent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-serif text-[22px] leading-[1.3] text-[color:var(--ink)] max-w-md">
                {l}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Next Project */}
      {nxt && (
        <section className="site-container pb-32 pt-8">
          <Link
            to={`/case/${nxt.slug}`}
            data-testid="case-next"
            className="group block relative overflow-hidden rounded-[2px] border border-[color:var(--line-strong)] bg-[color:var(--ink)] text-[color:var(--bg)]"
          >
            <div className="relative grid grid-cols-12 gap-6 items-center p-8 md:p-14">
              <div className="col-span-12 md:col-span-7">
                <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--bg)]/60">
                  NEXT PROJECT →
                </div>
                <h3 className="mt-3 font-serif text-[48px] md:text-[80px] leading-none">
                  {nxt.title}
                </h3>
                <p className="mt-3 font-serif italic text-[color:var(--bg)]/70 text-[20px]">
                  {nxt.subtitle}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase transition-transform duration-500 group-hover:translate-x-2">
                  Continue reading <ArrowUpRight size={14} />
                </div>
              </div>
              <div className="col-span-12 md:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px]">
                  <img
                    src={nxt.hero}
                    alt={nxt.title}
                    className="img-cover transition-transform duration-1000 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}
    </main>
  );
}

function Section({ num, label, title, children }) {
  return (
    <section
      data-testid={`case-section-${label.toLowerCase().replace(/\s+/g, "-")}`}
      className="site-container py-20 lg:py-28"
    >
      <div className="section-tag">
        <span className="num">{num} ·</span>
        <span>{label}</span>
      </div>
      <h2 data-reveal className="rise headline mt-4 text-[clamp(36px,5vw,64px)] max-w-[18ch]">
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Block({ label, text }) {
  return (
    <div
      data-reveal
      className="rise col-span-12 md:col-span-4 border-t border-[color:var(--line-strong)] pt-4"
    >
      <div className="eyebrow-ink">{label}</div>
      <p className="mt-4 text-[15px] leading-[1.65] text-[color:var(--ink-soft)]">
        {text}
      </p>
    </div>
  );
}

function WireframeArt({ seed, accent }) {
  const hash = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0);
  const bars = 5 + (hash % 3);
  return (
    <div className="absolute inset-0 p-5 flex flex-col gap-3">
      <div className="h-3 w-1/3 bg-[color:var(--line-strong)] rounded" />
      <div
        className="h-16 w-full rounded-[2px]"
        style={{ background: accent, opacity: 0.85 }}
      />
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className="h-2 rounded"
          style={{
            width: `${50 + ((hash + i * 13) % 45)}%`,
            background: "var(--line-strong)",
          }}
        />
      ))}
      <div className="mt-auto grid grid-cols-3 gap-2">
        <div className="h-10 rounded-[2px] bg-[color:var(--bg)]" />
        <div className="h-10 rounded-[2px] bg-[color:var(--bg)]" />
        <div className="h-10 rounded-[2px]" style={{ background: accent }} />
      </div>
    </div>
  );
}

function PrototypePreview({ accent }) {
  return (
    <div className="relative w-full aspect-[16/8] bg-gradient-to-br from-[color:var(--bg)] to-[color:var(--bg-warm)] border-t border-[color:var(--line)]">
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative">
          <div
            className="absolute -inset-12 rounded-full blur-3xl opacity-40"
            style={{ background: accent }}
          />
          <div className="relative flex items-end gap-4">
            <div className="w-24 h-40 md:w-32 md:h-52 rounded-[16px] bg-[color:var(--ink)] shadow-2xl" />
            <div className="w-40 h-56 md:w-56 md:h-72 rounded-[20px] bg-[color:var(--ink)] shadow-2xl border-4" style={{ borderColor: accent }} />
            <div className="w-24 h-40 md:w-32 md:h-52 rounded-[16px] bg-[color:var(--ink)] shadow-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
