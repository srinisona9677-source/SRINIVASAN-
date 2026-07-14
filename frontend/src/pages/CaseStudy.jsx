import React, { useEffect, useRef } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { CASE_STUDIES, LEARNINGS, nextCase } from "@/data/portfolio";
import { ArrowLeft, ArrowUpRight, ExternalLink, Quote } from "lucide-react";
import SplitText from "@/components/SplitText";
import Magnetic from "@/components/Magnetic";

export default function CaseStudy() {
  const { slug } = useParams();
  const c = CASE_STUDIES.find((x) => x.slug === slug);
  const nxt = c ? nextCase(slug) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (c) document.title = `${c.title} — Case Study · Srinivasan S.`;
  }, [slug, c]);

  if (!c) return <Navigate to="/" replace />;

  return (
    <main data-testid={`case-page-${c.slug}`} className="pt-20 relative">
      {/* Back link */}
      <div className="site-container pb-6">
        <Magnetic strength={0.2} as="span">
          <Link
            data-testid="case-back-link"
            to="/#projects"
            data-cursor-label="Home"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--muted)] hover:text-[color:var(--accent)] transition-colors"
          >
            <ArrowLeft size={14} /> Back to portfolio
          </Link>
        </Magnetic>
      </div>

      {/* Header meta */}
      <section className="site-container pt-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-12 gap-6 border-b border-[color:var(--line)] pb-4"
        >
          <div className="col-span-6 md:col-span-3 flex items-center gap-2 label-mono">
            <span className="text-[color:var(--ink)]">{c.category}</span>
            <span className="text-[color:var(--muted)]">/ {c.year}</span>
          </div>
          <div className="col-span-6 md:col-span-3 label-mono">CASE STUDY</div>
          <div className="col-span-12 md:col-span-6 md:text-right label-mono">
            CASE {c.number} / 04 · {c.role}
          </div>
        </motion.div>

        <div className="grid grid-cols-12 gap-6 mt-12">
          <div className="col-span-12 lg:col-span-8">
            <h1
              data-testid="case-title"
              className="font-display text-[color:var(--ink)] leading-[0.9]"
              style={{
                fontSize: "clamp(52px, 10vw, 160px)",
                fontVariationSettings: '"wdth" 80, "opsz" 96',
                letterSpacing: "-0.045em",
              }}
            >
              <SplitText text={c.title} stagger={0.06} />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-4 font-display italic text-[22px] md:text-[30px] text-[color:var(--muted)] max-w-[26ch]"
              style={{ fontVariationSettings: '"wdth" 95' }}
            >
              {c.subtitle}
            </motion.p>
          </div>

          <div className="col-span-12 lg:col-span-4 flex flex-col justify-end">
            <div className="grid grid-cols-3 gap-4">
              {c.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                >
                  <div
                    className="font-display text-[36px] md:text-[48px] leading-none text-[color:var(--ink)]"
                    style={{ fontVariationSettings: '"wdth" 80' }}
                  >
                    {m.value}
                  </div>
                  <div className="eyebrow mt-2 leading-tight">{m.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hero image with parallax */}
      <CaseHeroImage src={c.hero} title={c.title} role={c.role} number={c.number} />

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
          {c.research.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="col-span-12 md:col-span-4 border-t border-[color:var(--line-strong)] pt-4"
            >
              <div
                className="font-display text-[64px] md:text-[96px] leading-none text-[color:var(--ink)]"
                style={{ fontVariationSettings: '"wdth" 75' }}
              >
                {r.value}
              </div>
              <div className="mt-4 text-[14px] leading-[1.5] text-[color:var(--ink-soft)] max-w-[26ch]">
                {r.label}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Persona */}
      <Section num="03" label="PERSONA" title="Who I designed for.">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          A composite persona built from interviews and diary studies — the
          single user whose life this product must improve.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="grid grid-cols-12 gap-6 lg:gap-10 border border-[color:var(--line-strong)] rounded-[3px] p-6 md:p-10 bg-[color:var(--bg-elev)] relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[color:var(--accent)]/10 blur-3xl" />
          <div className="col-span-12 md:col-span-4 flex flex-col gap-4 relative">
            <div
              className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-[color:var(--accent)] text-[color:var(--accent-ink)] flex items-center justify-center font-display text-[52px]"
              style={{ fontVariationSettings: '"wdth" 85' }}
            >
              {c.persona.initial}
            </div>
            <div>
              <div
                className="font-display text-[32px] md:text-[40px] leading-none text-[color:var(--ink)]"
                style={{ fontVariationSettings: '"wdth" 85' }}
              >
                {c.persona.name}, <span className="text-[color:var(--muted)]">{c.persona.age}</span>
              </div>
              <div className="eyebrow mt-2">{c.persona.role}</div>
            </div>
            <div className="mt-2 flex items-start gap-2 font-display italic text-[18px] md:text-[20px] leading-[1.35] text-[color:var(--ink)]">
              <Quote size={20} className="text-[color:var(--accent)] flex-shrink-0 mt-1" />
              &ldquo;{c.persona.quote}&rdquo;
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 flex flex-col gap-3 relative">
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

          <div className="col-span-12 md:col-span-4 flex flex-col gap-3 relative">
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
        </motion.div>
      </Section>

      {/* Journey Map */}
      <Section num="04" label="JOURNEY MAP" title="From spark to success.">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          Emotional highs and lows across the user&apos;s end-to-end journey —
          the roadmap that guided every design decision.
        </motion.p>
        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute left-0 right-0 top-1.5 h-px bg-[color:var(--line-strong)] hidden md:block origin-left"
          />
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-4">
            {c.journey.map((j, i) => (
              <motion.div
                key={j.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-start gap-3"
              >
                <div className="w-3 h-3 rounded-full bg-[color:var(--accent)] hidden md:block relative">
                  <span className="absolute inset-0 rounded-full bg-[color:var(--accent)] animate-ping opacity-40" />
                </div>
                <div className="label-mono">
                  {j.step} · {j.phase}
                </div>
                <div
                  className="font-display text-[18px] md:text-[22px] leading-[1.2] text-[color:var(--ink)]"
                  style={{ fontVariationSettings: '"wdth" 90' }}
                >
                  {j.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Information Architecture */}
      <Section num="05" label="INFORMATION ARCHITECTURE" title="How it&apos;s organised.">
        <div className="grid grid-cols-12 gap-6">
          {c.ia.map((column, i) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="col-span-6 md:col-span-3 border-t border-[color:var(--line-strong)] pt-4"
            >
              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[color:var(--accent)]">
                  0{i + 1}
                </span>
                <span className="eyebrow-ink">{column.title}</span>
              </div>
              <ul className="flex flex-col gap-2">
                {column.items.map((it) => (
                  <li
                    key={it}
                    className="text-[15px] text-[color:var(--ink-soft)] border-b border-[color:var(--line)] py-2 hover:text-[color:var(--accent)] transition-colors"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Wireframes */}
      <Section num="06" label="WIREFRAMES" title="Skeletons before skin.">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          Low-fidelity screens focus attention on flow, hierarchy and copy — not
          polish. This is where the product idea gets stress-tested.
        </motion.p>
        <div className="grid grid-cols-12 gap-6">
          {c.wireframes.map((w, i) => (
            <motion.div
              key={w.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08 }}
              className="col-span-12 md:col-span-6 lg:col-span-3 group"
            >
              <div className="relative aspect-[3/4] bg-[color:var(--bg-elev)] rounded-[3px] overflow-hidden border border-[color:var(--line)] transition-transform duration-700 group-hover:-translate-y-1">
                <WireframeArt seed={w.code} accent={c.system.accentHex} />
                <div className="absolute top-2 left-2 font-mono text-[9px] tracking-[0.22em] uppercase text-[color:var(--muted)]">
                  {w.code}
                </div>
              </div>
              <div className="mt-3">
                <div
                  className="font-display text-[22px] leading-none text-[color:var(--ink)]"
                  style={{ fontVariationSettings: '"wdth" 85' }}
                >
                  {w.title}
                </div>
                <div className="mt-1 text-[13px] leading-[1.5] text-[color:var(--ink-soft)]">
                  {w.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Design System */}
      <Section num="07" label="DESIGN SYSTEM" title="A system built for scale.">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-2xl mb-10"
        >
          Typography, colour, motion tokens and components — designed to stay
          consistent while allowing expressive moments where they matter.
        </motion.p>
        <div className="grid grid-cols-12 gap-6">
          <SystemCard>
            <div className="eyebrow-ink">TYPE</div>
            <div
              className="mt-4 font-display text-[120px] leading-none text-[color:var(--ink)]"
              style={{ fontVariationSettings: '"wdth" 90' }}
            >
              Aa
            </div>
            <div className="mt-6 font-mono text-[12px] text-[color:var(--ink-soft)]">
              {c.system.typeface}
            </div>
          </SystemCard>

          <SystemCard>
            <div className="eyebrow-ink">ACCENT</div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-4 aspect-square rounded-[3px] w-full"
              style={{ background: c.system.accentHex }}
            />
            <div className="mt-4 font-mono text-[12px] text-[color:var(--ink)]">
              {c.system.accentHex}
            </div>
          </SystemCard>

          <SystemCard>
            <div className="eyebrow-ink">COLOR PALETTE</div>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {c.system.palette.map((hex, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 12, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex flex-col items-center gap-1"
                >
                  <div
                    className="w-full aspect-square rounded-[3px]"
                    style={{ background: hex }}
                  />
                  <div className="font-mono text-[9px] tracking-wider text-[color:var(--muted)]">
                    {hex}
                  </div>
                </motion.div>
              ))}
            </div>
          </SystemCard>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-12 border-t border-[color:var(--line-strong)] pt-4"
          >
            <div className="eyebrow-ink mb-4">COMPONENTS</div>
            <div className="flex flex-wrap gap-2">
              {c.system.components.map((cm) => (
                <span key={cm} className="chip">
                  {cm}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Key Features */}
      <Section num="08" label="KEY FEATURES" title="What makes it work.">
        <div className="grid grid-cols-12 gap-6">
          {c.features.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.05 }}
              className="col-span-6 md:col-span-4 lg:col-span-3 border-t border-[color:var(--line-strong)] pt-4 group hover:bg-[color:var(--bg-elev)] px-2 -mx-2 transition-colors duration-500"
            >
              <div
                className="feature-no text-[color:var(--ink)] group-hover:text-[color:var(--accent)] transition-colors"
                style={{ fontVariationSettings: '"wdth" 80' }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div
                className="mt-2 font-display text-[22px] leading-tight text-[color:var(--ink)]"
                style={{ fontVariationSettings: '"wdth" 85' }}
              >
                {f}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Prototype */}
      <Section num="09" label="FINAL UI · LIVE PROTOTYPE" title="Feel it, don&apos;t just read it.">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative rounded-[3px] border border-[color:var(--line-strong)] overflow-hidden bg-[color:var(--bg-elev)]"
          style={{ minHeight: 340 }}
        >
          <div className="p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="eyebrow">
                Interactive · Figma Live · Click inside to explore
              </div>
              <h3
                className="mt-2 font-display text-[36px] md:text-[52px] leading-none text-[color:var(--ink)]"
                style={{ fontVariationSettings: '"wdth" 85' }}
              >
                {c.title} · Live
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Magnetic strength={0.25}>
                <a href={c.prototype.caseUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" data-cursor-label="Open">
                  <span>Open Case Study</span> <ExternalLink size={14} />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a href={c.prototype.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" data-cursor-label="Live">
                  <span>Live Prototype</span> <ArrowUpRight size={14} />
                </a>
              </Magnetic>
            </div>
          </div>
          <PrototypePreview accent={c.system.accentHex} />
        </motion.div>
      </Section>

      {/* Learnings */}
      <Section num="10" label="LEARNINGS" title="What I learned along the way.">
        <div className="grid grid-cols-12 gap-6">
          {LEARNINGS.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08 }}
              className="col-span-12 md:col-span-6 border-t border-[color:var(--line-strong)] pt-6 flex items-start gap-4"
            >
              <span
                className="font-display text-[40px] leading-none text-[color:var(--accent)]"
                style={{ fontVariationSettings: '"wdth" 80' }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p
                className="font-display text-[22px] leading-[1.3] text-[color:var(--ink)] max-w-md"
                style={{ fontVariationSettings: '"wdth" 90' }}
              >
                {l}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Next Project */}
      {nxt && (
        <section className="site-container pb-32 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
          >
            <Link
              to={`/case/${nxt.slug}`}
              data-testid="case-next"
              data-cursor-label="Next"
              className="group block relative overflow-hidden rounded-[3px] border border-[color:var(--line-strong)] bg-[color:var(--bg-elev)]"
            >
              <div className="relative grid grid-cols-12 gap-6 items-center p-8 md:p-14">
                <div className="col-span-12 md:col-span-7">
                  <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--accent)]">
                    NEXT PROJECT →
                  </div>
                  <h3
                    className="mt-3 font-display text-[48px] md:text-[88px] leading-none text-[color:var(--ink)]"
                    style={{ fontVariationSettings: '"wdth" 80' }}
                  >
                    {nxt.title}
                  </h3>
                  <p
                    className="mt-3 font-display italic text-[color:var(--muted)] text-[20px]"
                    style={{ fontVariationSettings: '"wdth" 95' }}
                  >
                    {nxt.subtitle}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase transition-transform duration-500 group-hover:translate-x-2 text-[color:var(--ink)]">
                    Continue reading <ArrowUpRight size={14} />
                  </div>
                </div>
                <div className="col-span-12 md:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
                    <img
                      src={nxt.hero}
                      alt={nxt.title}
                      className="img-cover transition-transform duration-1000 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </section>
      )}
    </main>
  );
}

function CaseHeroImage({ src, title, role, number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);
  return (
    <section ref={ref} className="site-container mt-14">
      <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-[color:var(--bg-warm)] rounded-[3px]">
        <motion.img
          src={src}
          alt={title}
          className="img-cover"
          loading="eager"
          style={{ y, scale }}
        />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/95">
            CASE {number} / 04
          </span>
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/95">
            {role}
          </span>
        </div>
      </div>
    </section>
  );
}

function Section({ num, label, title, children }) {
  return (
    <section
      data-testid={`case-section-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      className="site-container py-20 lg:py-28 relative"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="section-tag"
      >
        <span className="num">{num} ·</span>
        <span>{label}</span>
      </motion.div>
      <SplitText
        as="h2"
        text={title}
        className="headline mt-6 text-[clamp(36px,5.4vw,72px)] max-w-[18ch] block"
        stagger={0.05}
      />
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Block({ label, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="col-span-12 md:col-span-4 border-t border-[color:var(--line-strong)] pt-4"
    >
      <div className="eyebrow-ink">{label}</div>
      <p className="mt-4 text-[15px] leading-[1.65] text-[color:var(--ink-soft)]">
        {text}
      </p>
    </motion.div>
  );
}

function SystemCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="col-span-12 md:col-span-4 border border-[color:var(--line-strong)] rounded-[3px] p-6 bg-[color:var(--bg-elev)]"
    >
      {children}
    </motion.div>
  );
}

function WireframeArt({ seed, accent }) {
  const hash = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0);
  const bars = 5 + (hash % 3);
  return (
    <div className="absolute inset-0 p-5 flex flex-col gap-3">
      <div className="h-3 w-1/3 bg-[color:var(--line-strong)] rounded" />
      <div
        className="h-16 w-full rounded-[3px]"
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
        <div className="h-10 rounded-[3px] bg-[color:var(--bg)]" />
        <div className="h-10 rounded-[3px] bg-[color:var(--bg)]" />
        <div className="h-10 rounded-[3px]" style={{ background: accent }} />
      </div>
    </div>
  );
}

function PrototypePreview({ accent }) {
  return (
    <div className="relative w-full aspect-[16/8] bg-gradient-to-br from-[color:var(--bg)] to-[color:var(--bg-elev)] border-t border-[color:var(--line)] overflow-hidden">
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative">
          <motion.div
            animate={{ opacity: [0.35, 0.5, 0.35] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-12 rounded-full blur-3xl"
            style={{ background: accent }}
          />
          <div className="relative flex items-end gap-4">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-24 h-40 md:w-32 md:h-52 rounded-[16px] bg-[color:var(--ink)] shadow-2xl"
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
              className="w-40 h-56 md:w-56 md:h-72 rounded-[20px] bg-[color:var(--ink)] shadow-2xl border-4"
              style={{ borderColor: accent }}
            />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="w-24 h-40 md:w-32 md:h-52 rounded-[16px] bg-[color:var(--ink)] shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
