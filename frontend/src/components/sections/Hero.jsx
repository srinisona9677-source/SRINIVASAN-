import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE, STATS, MARQUEE_WORDS } from "@/data/portfolio";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import SplitText from "@/components/SplitText";
import Magnetic from "@/components/Magnetic";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      data-testid="hero-section"
      id="top"
      className="relative pt-24 pb-6 lg:pt-28 lg:pb-10 site-container overflow-hidden"
    >
      {/* Ambient blobs */}
      <div
        className="blob"
        style={{
          background: "var(--accent)",
          width: 480,
          height: 480,
          top: -160,
          right: -140,
          opacity: 0.16,
        }}
      />

      {/* Top meta */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-6 border-b border-[color:var(--line)]"
      >
        {[
          { l: "Role", v: PROFILE.role },
          { l: "Based", v: PROFILE.based },
          { l: "Craft", v: PROFILE.craft },
          { l: "State", v: PROFILE.state, badge: true },
        ].map((it, i) => (
          <motion.div
            key={it.l}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.08 }}
            className="flex flex-col gap-1"
          >
            <span className="eyebrow">{it.l}</span>
            <span className="font-mono text-[13px] tracking-[0.02em] text-[color:var(--ink)] flex items-center gap-2">
              {it.badge && <span className="pulse-dot" />} {it.v}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="flex items-center justify-between pt-4 pb-8"
      >
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--muted)]">
          <span>{PROFILE.tagline}</span>
          <span className="hidden md:inline text-[color:var(--accent)]">— 88%</span>
        </div>
        <div className="hidden md:flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase">
          <span className="pulse-dot" />
          <span>OPEN TO OPPORTUNITIES · 2026</span>
        </div>
      </motion.div>

      {/* Big name + portrait */}
      <div className="grid grid-cols-12 gap-6 lg:gap-8 items-end">
        <motion.div className="col-span-12 lg:col-span-8" style={{ opacity }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-mono text-[12px] tracking-[0.22em] uppercase text-[color:var(--muted)] mb-8 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-[color:var(--muted)]" />
            HI, I&apos;M
          </motion.p>

          <h1
            data-testid="hero-name"
            className="font-display text-[color:var(--ink)] leading-[0.88]"
            style={{
              fontSize: "clamp(60px, 15vw, 240px)",
              fontVariationSettings: '"wdth" 85, "opsz" 96',
              letterSpacing: "-0.045em",
            }}
          >
            <SplitText text={PROFILE.firstName} stagger={0.09} mount />
            <br />
            <SplitText
              text={PROFILE.lastName}
              stagger={0.09}
              delay={0.35}
              mount
              wordClassName="italic text-[color:var(--accent)]"
              className="italic text-[color:var(--accent)]"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="max-w-xl mt-10 text-[15px] leading-[1.6] text-[color:var(--ink-soft)]"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-wrap items-center gap-3 mt-8"
          >
            <Magnetic strength={0.25}>
              <a data-testid="hero-cta-projects" href="#projects" className="btn-primary" data-cursor-label="View">
                <span>View Projects</span>
                <ArrowDown size={14} />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                data-testid="hero-cta-resume"
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                data-cursor-label="PDF"
              >
                <span>Download Resume</span>
                <ArrowUpRight size={14} />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                data-testid="hero-cta-contact"
                href="#contact"
                className="btn-ghost"
                data-cursor-label="Say hi"
              >
                <span>Contact Me</span>
                <ArrowDown size={14} />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div
          className="col-span-12 lg:col-span-4"
          style={{ y: y2 }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div
            className="relative aspect-[3/4] w-full overflow-hidden bg-[color:var(--bg-warm)] rounded-[3px] grain group"
            data-cursor-label="Portrait"
          >
            <motion.img
              data-testid="hero-portrait"
              src={PROFILE.portrait}
              alt="Srinivasan S — portrait"
              className="img-cover"
              loading="eager"
              style={{ scale }}
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/95">
                PORTRAIT / &apos;26 / 01
              </span>
              <span className="flex items-center gap-1 font-mono text-[10px] tracking-[0.22em] uppercase text-white/95">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
                LIVE
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 z-10 flex items-end justify-between">
              <div>
                <div className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/70">Location</div>
                <div className="font-display text-[24px] text-white leading-none mt-1">Bengaluru</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/70">Craft</div>
                <div className="font-display text-[24px] text-white leading-none mt-1">UI/UX</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-[color:var(--line)]"
      >
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="font-display text-[48px] md:text-[64px] leading-none text-[color:var(--ink)]" style={{ fontVariationSettings: '"wdth" 80, "opsz" 96' }}>
              {s.value}
            </div>
            <div className="eyebrow mt-2">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Marquee */}
      <motion.div
        style={{ y: y1 }}
        className="mt-16 lg:mt-24 -mx-5 lg:-mx-14 border-y border-[color:var(--line)] py-6 relative marquee-mask"
      >
        <div className="marquee">
          <div className="marquee-track font-display italic text-[color:var(--ink)]" style={{ fontSize: "clamp(36px,6vw,72px)", fontVariationSettings: '"wdth" 85' }}>
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
              <span key={i} className="inline-flex items-center gap-6">
                {w}
                <span className="text-[color:var(--accent)] not-italic font-sans text-[28px]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="flex items-center justify-between pt-6"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[color:var(--muted)]">
          SCROLL TO EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-[color:var(--muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
