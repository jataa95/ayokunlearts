"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Inertial scrolling. Paused while the menu or lightbox is open; skipped on touch and reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({ duration: 1.2, anchors: { offset: -20 }, autoRaf: true });
    const html = document.documentElement;
    const sync = () => {
      if (html.classList.contains("menu-open") || html.classList.contains("modal-open")) lenis.stop();
      else lenis.start();
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
