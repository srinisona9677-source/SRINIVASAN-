import React from "react";
import { motion } from "framer-motion";
import { PROFILE, BEHANCE_CATEGORIES } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import SplitText from "@/components/SplitText";
import Magnetic from "@/components/Magnetic";
import { ArrowUpRight } from "lucide-react";

export default function Behance() {
  return (
    <section
      data-testid="behance-section"
      id="behance"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(08)" label="BEHANCE" />

      <div className="grid grid-cols-12 gap-6 mt-8 items-end">
        <div className="col-span-12 lg:col-span-8">
          <SplitText
            as="h2"
            text="Explore my full design universe."
            className="headline text-[clamp(40px,6.4vw,88px)] max-w-[16ch]"
            stagger={0.05}
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-xl"
          >
            Case studies, explorations, illustrations and process work — the full
            library of my design craft lives on Behance.
          </motion.p>
          <Magnetic strength={0.25}>
            <a
              data-testid="behance-cta"
              href={PROFILE.behance}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="Open"
              className="btn-primary mt-8"
            >
              <span>View Behance Portfolio</span>
              <ArrowUpRight size={14} />
            </a>
          </Magnetic>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="border-t border-[color:var(--line-strong)]">
            {BEHANCE_CATEGORIES.map((b, i) => (
              <motion.a
                key={b.title}
                href={PROFILE.behance}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                data-cursor-label="Open"
                className="flex items-center justify-between py-4 border-b border-[color:var(--line)] group hover:bg-[color:var(--bg-elev)] px-1 transition-colors"
              >
                <span
                  className="font-display text-[22px] leading-none text-[color:var(--ink)] transition-transform duration-500 group-hover:translate-x-1"
                  style={{ fontVariationSettings: '"wdth" 85' }}
                >
                  {b.title}
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase inline-flex items-center gap-2 transition-transform duration-500 group-hover:-translate-x-1 text-[color:var(--accent)]">
                  EXPLORE
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
