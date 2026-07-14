import React from "react";
import { motion } from "framer-motion";
import { PRACTICE } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import SplitText from "@/components/SplitText";
import { ArrowUpRight } from "lucide-react";

export default function Practice() {
  return (
    <section
      data-testid="practice-section"
      id="practice"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(07)" label="PRACTICE WORK" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-7">
          <SplitText
            as="h2"
            text="Play, iterate, experiment."
            className="headline text-[clamp(40px,6.4vw,88px)] max-w-[15ch]"
            stagger={0.05}
          />
        </div>
      </div>

      <div className="mt-14 -mx-5 lg:-mx-14 overflow-x-auto no-scrollbar">
        <div className="flex gap-6 lg:gap-8 px-5 lg:px-14 pb-4">
          {PRACTICE.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`practice-card-${p.title}`}
              data-cursor-label="View"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className="group flex-shrink-0 w-[280px] md:w-[360px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--bg-warm)] rounded-[3px]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="img-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-3 left-3 z-10">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/95 bg-black/30 backdrop-blur px-2 py-1 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 w-11 h-11 rounded-full bg-[color:var(--accent)] text-[color:var(--accent-ink)] flex items-center justify-center transition-transform duration-500 group-hover:rotate-45 z-10">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <div className="pt-3 flex items-baseline justify-between">
                <div className="font-display text-[26px] leading-none text-[color:var(--ink)]" style={{ fontVariationSettings: '"wdth" 85' }}>
                  {p.title}
                </div>
                <div className="font-mono text-[10px] tracking-[0.22em] text-[color:var(--muted)]">
                  {String(i + 1).padStart(2, "0")} / {String(PRACTICE.length).padStart(2, "0")}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
