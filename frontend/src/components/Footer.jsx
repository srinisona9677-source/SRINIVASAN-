import React, { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  const [year, setYear] = useState("2026");
  useEffect(() => setYear(String(new Date().getFullYear())), []);
  return (
    <footer
      data-testid="site-footer"
      className="site-container border-t border-[color:var(--line)] py-8"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded-full border border-[color:var(--ink)] flex items-center justify-center font-serif text-[13px] leading-none">
            S
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[color:var(--muted)]">
            © {year} {PROFILE.fullName} — Designed & Built in Chennai
          </span>
        </div>
        <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--muted)]">
          <a href={`mailto:${PROFILE.email}`} className="link-underline">
            Email
          </a>
          <a
            href={PROFILE.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            Behance
          </a>
          <a href="#top" className="link-underline">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
