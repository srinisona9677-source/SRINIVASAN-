import React from "react";
import { motion } from "framer-motion";
import { PROCESS } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import SplitText from "@/components/SplitText";

export default function Process() {
  return (
    <section
      data-testid="process-section"
      id="process"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(05)" label="DESIGN PROCESS" side="EMPATHIZE → SHIP" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-8">
          <SplitText
            as="h2"
            text="From messy questions to clear answers."
            className="headline text-[clamp(40px,6.4vw,88px)] max-w-[15ch]"
            stagger={0.05}
          />
        </div>
      </div>

      <div className="mt-16 border-t border-[color:var(--line-strong)]">
        {PROCESS.map((p, i) => (
          <ProcessRow key={p.step} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

function ProcessRow({ p, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      data-testid={`process-row-${p.step}`}
      className="group grid grid-cols-12 gap-4 items-baseline py-8 border-b border-[color:var(--line)] transition-colors duration-500 hover:bg-[color:var(--bg-elev)] px-1 relative overflow-hidden"
    >
      {/* accent scan on hover */}
      <div className="absolute inset-y-0 left-0 w-0 bg-[color:var(--accent)]/10 group-hover:w-full transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]" />
      <div className="col-span-2 md:col-span-1 label-mono relative">{p.step}</div>
      <div className="col-span-10 md:col-span-4 relative">
        <h3
          className="font-display text-[32px] md:text-[48px] leading-none text-[color:var(--ink)] transition-transform duration-700 group-hover:translate-x-3"
          style={{ fontVariationSettings: '"wdth" 85' }}
        >
          {p.title}
        </h3>
      </div>
      <div className="col-span-12 md:col-span-6 md:col-start-7 text-[15px] leading-[1.6] text-[color:var(--ink-soft)] max-w-lg relative">
        {p.desc}
      </div>
      <div className="hidden md:block col-span-1 text-right font-mono text-[10px] tracking-[0.2em] uppercase text-[color:var(--accent)] relative">
        {String(i + 1).padStart(2, "0")} / 09
      </div>
    </motion.div>
  );
}
