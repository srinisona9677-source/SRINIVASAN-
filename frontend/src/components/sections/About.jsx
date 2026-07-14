import React from "react";
import { motion } from "framer-motion";
import { PROFILE, STATS, ACHIEVEMENTS, EDUCATION } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import SplitText from "@/components/SplitText";

const PILLS = ["Research Driven", "Design Thinking", "Interaction", "Systems", "Accessibility"];

export default function About() {
  return (
    <section
      data-testid="about-section"
      id="about"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(01)" label="ABOUT" />

      <div className="grid grid-cols-12 gap-6 lg:gap-10 mt-10">
        <div className="col-span-12 lg:col-span-7">
          <SplitText
            as="h2"
            className="headline text-[clamp(40px,6.4vw,88px)] max-w-[16ch]"
            text="Design is not just how it looks — it&apos;s how it works."
            stagger={0.045}
          />
        </div>
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6 pt-6 lg:pt-10">
          {PROFILE.aboutBody.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="text-[15px] leading-[1.65] text-[color:var(--ink-soft)]"
            >
              {p}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 mt-2"
          >
            {PILLS.map((p) => (
              <span key={p} className="chip">
                {p}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Education */}
      <div className="grid grid-cols-12 gap-6 mt-20">
        <div className="col-span-12 md:col-span-4">
          <div className="section-tag">
            <span className="num">(02)</span>
            <span>Education</span>
          </div>
        </div>
        <div className="col-span-12 md:col-span-8">
          <div className="border-t border-[color:var(--line-strong)]">
            {EDUCATION.map((e, i) => (
              <motion.div
                key={e.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.08, duration: 0.7 }}
                className="grid grid-cols-12 gap-4 py-6 border-b border-[color:var(--line)] group items-baseline hover:bg-[color:var(--bg-elev)] px-1 transition-colors"
              >
                <div className="col-span-12 md:col-span-3 label-mono">{e.period}</div>
                <div className="col-span-12 md:col-span-9">
                  <div className="font-display text-[22px] md:text-[28px] leading-tight text-[color:var(--ink)] transition-transform duration-500 group-hover:translate-x-1" style={{ fontVariationSettings: '"wdth" 85' }}>
                    {e.degree}
                  </div>
                  <div className="mt-1 text-[13px] text-[color:var(--muted)]">{e.school}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="grid grid-cols-12 gap-6 mt-16">
        <div className="col-span-12 md:col-span-4">
          <div className="section-tag">
            <span className="num">(03)</span>
            <span>Achievements</span>
          </div>
        </div>
        <div className="col-span-12 md:col-span-8 grid md:grid-cols-2 gap-x-8 gap-y-6 pt-2">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-3"
            >
              <span className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--accent)] mt-1">
                0{i + 1}
              </span>
              <p className="text-[14px] leading-[1.55] text-[color:var(--ink-soft)]">{a}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-8 border-t border-[color:var(--line)]">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <div
              className="font-display text-[48px] md:text-[72px] leading-none text-[color:var(--ink)]"
              style={{ fontVariationSettings: '"wdth" 80' }}
            >
              {s.value}
            </div>
            <div className="eyebrow mt-2">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
