import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import SplitText from "@/components/SplitText";
import Magnetic from "@/components/Magnetic";
import { ArrowUpRight, Mail, Phone, MapPin, Link as LinkIcon, ArrowRight, Linkedin } from "lucide-react";

export default function Contact() {
  const rows = [
    { label: "EMAIL", value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: Mail },
    { label: "PHONE", value: PROFILE.phone, href: `tel:${PROFILE.phoneRaw}`, icon: Phone },
    { label: "LOCATION", value: PROFILE.based, href: "#", icon: MapPin },
    { label: "BEHANCE", value: PROFILE.behanceHandle, href: PROFILE.behance, external: true, icon: LinkIcon },
    { label: "LINKEDIN", value: PROFILE.linkedinHandle, href: PROFILE.linkedin, external: true, icon: Linkedin },
  ];

  return (
    <section
      data-testid="contact-section"
      id="contact"
      className="site-container py-24 lg:py-32 relative overflow-hidden"
    >
      <div
        className="blob"
        style={{
          background: "var(--accent)",
          width: 520,
          height: 520,
          bottom: -180,
          left: -140,
          opacity: 0.14,
        }}
      />
      <SectionHeader num="(09)" label="CONTACT" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-8 relative z-10">
          <SplitText
            as="h2"
            text="Let&apos;s design something great."
            className="headline text-[clamp(56px,10vw,150px)] max-w-[14ch]"
            stagger={0.05}
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-[16px] leading-[1.65] text-[color:var(--ink-soft)] max-w-xl"
          >
            Open for design roles, freelance product work, and thoughtful
            collaborations. I usually reply within 24 hours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Magnetic strength={0.25}>
              <a data-testid="contact-cta-email" href={`mailto:${PROFILE.email}`} className="btn-primary" data-cursor-label="Send">
                <Mail size={14} /> <span>Email Me</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a data-testid="contact-cta-call" href={`tel:${PROFILE.phoneRaw}`} className="btn-ghost" data-cursor-label="Call">
                <Phone size={14} /> <span>Call Me</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                data-testid="contact-cta-behance"
                href={PROFILE.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                data-cursor-label="Open"
              >
                <LinkIcon size={14} /> <span>Behance</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                data-testid="contact-cta-linkedin"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                data-cursor-label="Open"
              >
                <Linkedin size={14} /> <span>LinkedIn</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                data-testid="contact-cta-resume"
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                data-cursor-label="PDF"
              >
                <ArrowUpRight size={14} /> <span>Download Resume</span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9 relative z-10">
          <div className="border-t border-[color:var(--line-strong)]">
            {rows.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.a
                  key={r.label}
                  href={r.href}
                  target={r.external ? "_blank" : undefined}
                  rel={r.external ? "noopener noreferrer" : undefined}
                  data-testid={`contact-row-${r.label}`}
                  data-cursor-label={r.label === "PHONE" ? "Call" : r.label === "EMAIL" ? "Email" : "Open"}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group flex items-center justify-between py-5 border-b border-[color:var(--line)] transition-colors duration-300 hover:bg-[color:var(--bg-elev)] px-1"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className="text-[color:var(--muted)] group-hover:text-[color:var(--accent)] transition-colors" />
                    <div className="flex flex-col gap-1">
                      <span className="eyebrow">{r.label}</span>
                      <span
                        className="font-display text-[20px] md:text-[22px] leading-none text-[color:var(--ink)]"
                        style={{ fontVariationSettings: '"wdth" 90' }}
                      >
                        {r.value}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-[color:var(--muted)] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[color:var(--accent)]"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
