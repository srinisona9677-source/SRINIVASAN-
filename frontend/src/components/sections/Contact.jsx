import React from "react";
import { PROFILE } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/About";
import { useRevealAll } from "@/hooks/useReveal";
import { ArrowUpRight, Mail, Phone, MapPin, Link as LinkIcon, ArrowRight } from "lucide-react";

export default function Contact() {
  useRevealAll();
  const rows = [
    { label: "EMAIL", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: "PHONE", value: PROFILE.phone, href: `tel:${PROFILE.phoneRaw}` },
    { label: "LOCATION", value: PROFILE.based, href: "#" },
    { label: "BEHANCE", value: PROFILE.behanceHandle, href: PROFILE.behance, external: true },
  ];

  return (
    <section
      data-testid="contact-section"
      id="contact"
      className="site-container py-24 lg:py-32 relative"
    >
      <SectionHeader num="(07)" label="CONTACT" />

      <div className="grid grid-cols-12 gap-6 mt-8">
        <div className="col-span-12 lg:col-span-8">
          <h2
            data-reveal
            className="rise headline text-[clamp(48px,8vw,120px)] max-w-[14ch]"
          >
            Let&apos;s design <em>something great.</em>
          </h2>
          <p
            data-reveal
            className="rise mt-8 text-[16px] leading-[1.65] text-[color:var(--ink-soft)] max-w-xl"
          >
            Open for design roles, freelance product work, and thoughtful
            collaborations. Usually replies within 24 hours.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              data-testid="contact-cta-email"
              href={`mailto:${PROFILE.email}`}
              className="btn-primary"
            >
              <Mail size={14} /> Email Me
            </a>
            <a
              data-testid="contact-cta-call"
              href={`tel:${PROFILE.phoneRaw}`}
              className="btn-ghost"
            >
              <Phone size={14} /> Call Me
            </a>
            <a
              data-testid="contact-cta-behance"
              href={PROFILE.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <LinkIcon size={14} /> Behance
            </a>
            <a
              data-testid="contact-cta-resume"
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <ArrowUpRight size={14} /> Download Resume
            </a>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="border-t border-[color:var(--line-strong)]">
            {rows.map((r) => (
              <a
                key={r.label}
                href={r.href}
                target={r.external ? "_blank" : undefined}
                rel={r.external ? "noopener noreferrer" : undefined}
                data-testid={`contact-row-${r.label}`}
                data-reveal
                className="rise group flex items-center justify-between py-5 border-b border-[color:var(--line)] transition-colors duration-300 hover:bg-[color:var(--bg-warm)] px-1"
              >
                <div className="flex flex-col gap-1">
                  <span className="eyebrow">{r.label}</span>
                  <span className="font-serif text-[20px] md:text-[22px] leading-none text-[color:var(--ink)]">
                    {r.value}
                  </span>
                </div>
                {r.label === "LOCATION" ? (
                  <MapPin size={16} className="text-[color:var(--muted)]" />
                ) : (
                  <ArrowRight
                    size={16}
                    className="text-[color:var(--muted)] transition-transform duration-500 group-hover:translate-x-1"
                  />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
