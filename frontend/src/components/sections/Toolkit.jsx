import React from "react";
import { motion } from "framer-motion";
import { TOOLKIT } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import SplitText from "@/components/SplitText";

export default function Toolkit() {
  return (
    <section
      data-testid="toolkit-section"
      id="toolkit"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(06)" label="TOOLKIT" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-7">
          <SplitText
            as="h2"
            text="Skills & tools I design with."
            className="headline text-[clamp(40px,6.4vw,88px)] max-w-[16ch]"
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
            A curated set of the design, research and collaboration tools I rely
            on to ship polished, evidence-based work.
          </motion.p>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-8">
        {TOOLKIT.map((g, gi) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: gi * 0.06, duration: 0.7 }}
            data-testid={`toolkit-group-${g.group}`}
            className="col-span-12 md:col-span-6 lg:col-span-4 border-t border-[color:var(--line-strong)] pt-4"
          >
            <div className="flex items-baseline justify-between">
              <div className="label-mono">{g.group}</div>
              <div className="font-mono text-[10px] tracking-[0.22em] text-[color:var(--muted)]">
                {String(gi + 1).padStart(2, "0")}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
              {g.items.map((it, i) => (
                <motion.span
                  key={it}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.05 + i * 0.03 }}
                  className="inline-block px-3 py-1.5 border border-[color:var(--line-strong)] rounded-full text-[13px] font-mono text-[color:var(--ink)] transition-all duration-300 hover:bg-[color:var(--accent)] hover:text-[color:var(--accent-ink)] hover:border-[color:var(--accent)] hover:-translate-y-0.5"
                >
                  {it}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
