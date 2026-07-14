import React, { useEffect, useRef, useState } from "react";

/**
 * Custom cursor with two lerp'd elements + hover states.
 * Applies to elements with:
 *   [data-cursor="link"]  – big filled circle
 *   [data-cursor="text"]  – I-beam
 *   [data-cursor-label]   – shows label
 * Automatically detects <a>, <button>, [role="button"], .cursor-hover
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) {
      setEnabled(false);
      document.documentElement.style.cursor = "auto";
      return;
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      }
      // update spotlight vars
      document.documentElement.style.setProperty("--mx", `${mx}px`);
      document.documentElement.style.setProperty("--my", `${my}px`);

      if (labelRef.current) {
        labelRef.current.style.transform = `translate(${mx + 24}px, ${my - 24}px)`;
      }
    };

    let raf;
    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    const setState = (state, label) => {
      if (ringRef.current) ringRef.current.dataset.state = state || "";
      if (dotRef.current) dotRef.current.style.opacity = state === "link" ? "0" : "1";
      if (labelRef.current) {
        labelRef.current.dataset.visible = label ? "true" : "false";
        labelRef.current.textContent = label || "";
      }
    };

    const onOver = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const linkEl = t.closest(
        'a, button, [role="button"], [data-cursor="link"], .cursor-hover'
      );
      const textEl = t.closest('input, textarea, [data-cursor="text"]');
      const labelEl = t.closest("[data-cursor-label]");
      if (linkEl) {
        setState("link", labelEl?.getAttribute("data-cursor-label"));
      } else if (textEl) {
        setState("text");
      } else {
        setState("", null);
      }
    };

    const onOut = () => setState("", null);
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (labelRef.current) labelRef.current.dataset.visible = "false";
    };
    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.body.addEventListener("mouseleave", onLeave);
    document.body.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.body.removeEventListener("mouseleave", onLeave);
      document.body.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={labelRef} className="cursor-label" data-visible="false" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
    </>
  );
}
