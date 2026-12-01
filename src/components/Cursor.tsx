"use client";

import { useEffect, useRef } from "react";

/**
 * A soft paint-dot cursor. Elements with data-cursor="Label" grow it into a labelled disc.
 * Only on fine pointers; the native cursor stays for text fields.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = dot.current!;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0, visible = false;

    const read = (target: Element | null) => {
      const t = target?.closest<HTMLElement>("[data-cursor]");
      const text = t?.dataset.cursor ?? "";
      el.classList.toggle("is-label", !!text);
      el.classList.toggle("is-link", !text && !!target?.closest("a, button, label, summary, input[type=range]"));
      el.classList.toggle("is-text", !!target?.closest("input:not([type=range]), textarea"));
      if (label.current && text && label.current.textContent !== text) label.current.textContent = text;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        x = tx;
        y = ty;
        el.classList.add("is-visible");
      }
      read(e.target as Element | null);
    };
    // content moves under a still pointer while scrolling (and in the gallery walk)
    let pending = 0;
    const onScroll = () => {
      if (!visible || pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        read(document.elementFromPoint(tx, ty));
      });
    };
    const leave = () => {
      visible = false;
      el.classList.remove("is-visible");
    };
    const down = () => el.classList.add("is-down");
    const up = () => el.classList.remove("is-down");
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(pending);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div ref={dot} className="cursor" aria-hidden>
      <span ref={label} className="cursor__label" />
    </div>
  );
}
