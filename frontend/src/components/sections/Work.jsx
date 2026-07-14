import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import SplitText from "@/components/SplitText";
import { ArrowUpRight } from "lucide-react";

export default function Work() {
  return (
    <section
      data-testid="work-section"
      id="projects"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(04)" label="SELECTED WORK" side="04 CASES · 2025" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-7">
          <SplitText
            as="h2"
            text="Four stories. One design language."
            className="headline text-[clamp(40px,6.4vw,88px)] max-w-[14ch]"
            stagger={0.05}
          />
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 self-end">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[15px] leading-[1.6] text-[color:var(--ink-soft)] max-w-md"
          >
            Product concepts spanning spatial computing, healthcare, fintech and
            AI — each shaped by research, systems and craft.
          </motion.p>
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
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      className={`col-span-12 md:col-span-6 ${
        isLeft ? "md:mt-0" : "md:mt-16 lg:mt-28"
      }`}
    >
      <Link
        to={`/case/${c.slug}`}
        data-testid={`work-card-${c.slug}`}
        data-cursor-label="Open case"
        className="group block"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--bg-warm)] rounded-[3px]">
          <motion.img
            src={c.hero}
            alt={c.title}
            className="img-cover"
            loading="lazy"
            style={{ y: imgY }}
          />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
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
          <div className="absolute bottom-3 right-3 w-14 h-14 rounded-full bg-[color:var(--accent)] text-[color:var(--accent-ink)] flex items-center justify-center transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110 z-10">
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="pt-5 flex items-start justify-between gap-6">
          <div>
            <div className="eyebrow-ink">
              CASE STUDY {c.number} · {c.role}
            </div>
            <h3
              className="font-display text-[36px] md:text-[52px] leading-[1.03] mt-2 text-[color:var(--ink)] transition-transform duration-700 group-hover:-translate-y-1"
              style={{ fontVariationSettings: '"wdth" 85' }}
            >
              {c.title}
            </h3>
            <p className="mt-1 font-display italic text-[18px] md:text-[22px] text-[color:var(--muted)] max-w-md" style={{ fontVariationSettings: '"wdth" 90' }}>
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

        <div className="mt-6 flex items-center gap-2 link-arrow font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--accent)]">
          VIEW CASE <ArrowUpRight size={14} />
        </div>
      </Link>
    </motion.div>
  );
}
