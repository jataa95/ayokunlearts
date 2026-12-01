"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { works, type Category } from "@/content/site";
import { openWork } from "./enquire";

const filters: ("All" | Category)[] = ["All", "Landscapes", "Still life", "Portraits"];

/** The exhibition list: every work as a catalogue entry, with a preview that trails the cursor. */
export function Catalogue() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [hover, setHover] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const list = useMemo(() => (filter === "All" ? works : works.filter((w) => w.category === filter)), [filter]);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const el = preview.current!;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${(tx - x) * 0.04}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const count = (f: (typeof filters)[number]) => (f === "All" ? works.length : works.filter((w) => w.category === f).length);

  return (
    <section id="works" className="section catalogue">
      <div className="wrap">
        <div className="catalogue__head" data-reveal>
          <div>
            <p className="eyebrow">Catalogue</p>
            <h2 className="display">
              Every work, <em>in one list</em>
            </h2>
          </div>
          <div className="filters" role="toolbar" aria-label="Filter works">
            {filters.map((f) => (
              <button key={f} className={`chip${filter === f ? " is-active" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
                <sup>{count(f)}</sup>
              </button>
            ))}
          </div>
        </div>

        <ol className="cat-list" key={filter} onMouseEnter={() => setArmed(true)} onMouseLeave={() => setHover(null)}>
          {list.map((w, n) => (
            <li key={w.slug} style={{ animationDelay: `${n * 40}ms` }}>
              <button
                className="cat-row"
                onMouseEnter={() => setHover(w.slug)}
                onFocus={() => setHover(w.slug)}
                onClick={() => openWork(w.slug, list.map((x) => x.slug))}
                data-cursor="Open"
              >
                <span className="cat-row__n">{String(n + 1).padStart(2, "0")}</span>
                <span className="cat-row__thumb" aria-hidden>
                  <Image src={w.src} alt="" fill sizes="64px" />
                </span>
                <span className="cat-row__title">{w.title}</span>
                <span className="cat-row__medium">{w.medium}</span>
                <span className="cat-row__size">{w.size ?? "—"}</span>
                <span className="cat-row__cat">{w.commissioned ? "Commission" : w.category}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div ref={preview} className={`cat-preview${hover ? " is-on" : ""}`} aria-hidden>
        {armed &&
          works.map((w) => (
            <Image key={w.slug} src={w.src} alt="" width={w.w} height={w.h} sizes="300px" loading="eager" className={hover === w.slug ? "is-active" : ""} />
          ))}
      </div>
    </section>
  );
}
