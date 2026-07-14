import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PROFILE } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/Magnetic";

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [time, setTime] = useState("");
  const location = useLocation();
  const { theme, toggle } = useTheme();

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
    <motion.header
      data-testid="top-bar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md bg-[color:var(--bg)]/70" : "bg-transparent"
      }`}
      style={{ borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent" }}
    >
      <div className="site-container flex items-center justify-between h-14">
        <Link
          data-testid="top-bar-logo"
          to="/"
          className="flex items-center gap-3 group"
          data-cursor-label="Home"
        >
          <span className="relative w-7 h-7 rounded-full border border-[color:var(--ink)] flex items-center justify-center font-display text-[15px] leading-none overflow-hidden">
            <span className="transition-transform duration-700 group-hover:-translate-y-full absolute inset-0 flex items-center justify-center">
              S
            </span>
            <span className="transition-transform duration-700 translate-y-full group-hover:translate-y-0 absolute inset-0 flex items-center justify-center text-[color:var(--accent)]">
              S
            </span>
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase">
            SRINIVASAN.S / PORTFOLIO
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 font-mono text-[11px] tracking-[0.2em] uppercase">
          <NavLink href="#projects" label="Work" />
          <NavLink href="#about" label="About" />
          <NavLink href="#process" label="Process" />
          <NavLink href="#toolkit" label="Toolkit" />
          <NavLink href="#contact" label="Contact" />
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden md:flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--muted)]">
            <span className="pulse-dot" /> IST {time}
          </span>
          <Magnetic strength={0.25}>
            <button
              data-testid="theme-toggle"
              onClick={toggle}
              aria-label="Toggle theme"
              data-cursor-label={theme === "dark" ? "Light" : "Dark"}
              className="relative w-9 h-9 rounded-full border border-[color:var(--line-strong)] flex items-center justify-center overflow-hidden hover:border-[color:var(--accent)] transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ y: 20, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -20, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 grid place-items-center"
                  >
                    <Sun size={14} className="text-[color:var(--ink)]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ y: 20, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -20, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 grid place-items-center"
                  >
                    <Moon size={14} className="text-[color:var(--ink)]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </Magnetic>
        </div>
      </div>
      <div
        aria-hidden="true"
        style={{
          height: 2,
          background: "var(--accent)",
          width: `${scrollPct}%`,
          transition: "width 120ms linear",
        }}
      />
    </motion.header>
  );
}

function NavLink({ href, label }) {
  return (
    <a
      href={href}
      data-cursor-label={label}
      className="relative link-arrow text-[color:var(--ink)] hover:text-[color:var(--accent)] transition-colors"
    >
      {label}
    </a>
  );
}
