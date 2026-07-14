import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PROFILE } from "@/data/portfolio";

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [time, setTime] = useState("");
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const y = h.scrollTop;
      const total = h.scrollHeight - h.clientHeight;
      setScrolled(y > 6);
      setScrollPct(total > 0 ? Math.min(100, (y / total) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const upd = () => {
      const now = new Date();
      const opts = { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" };
      setTime(new Intl.DateTimeFormat("en-GB", opts).format(now));
    };
    upd();
    const t = setInterval(upd, 1000 * 30);
    return () => clearInterval(t);
  }, []);

  return (
    <header
      data-testid="top-bar"
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md bg-[color:var(--bg)]/85" : "bg-transparent"
      }`}
      style={{ borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent" }}
    >
      <div className="site-container flex items-center justify-between h-14">
        <Link
          data-testid="top-bar-logo"
          to="/"
          className="flex items-center gap-2 group"
        >
          <span className="w-6 h-6 rounded-full border border-[color:var(--ink)] flex items-center justify-center font-serif text-[13px] leading-none transition-transform duration-500 group-hover:rotate-[360deg]">
            S
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase">
            {PROFILE.firstName.toUpperCase()}.{PROFILE.lastName.replace(".", "").toUpperCase()} / PORTFOLIO
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--muted)]">
            {PROFILE.year} · {PROFILE.location}
          </span>
          <span className="hidden lg:inline-block w-px h-4 bg-[color:var(--line-strong)]" />
          <span className="hidden lg:flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--muted)]">
            <span className="pulse-dot" /> IST · {time}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--muted)]">
          <span className="hidden sm:inline">— INDEX /</span>
          <span className="text-[color:var(--ink)]">{PROFILE.index}</span>
        </div>
      </div>
      <div
        aria-hidden="true"
        style={{
          height: 2,
          background: "var(--ink)",
          width: `${scrollPct}%`,
          transition: "width 120ms linear",
        }}
      />
    </header>
  );
}
