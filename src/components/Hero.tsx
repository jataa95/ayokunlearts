"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroSlides, works } from "@/content/site";
import { openWork } from "./enquire";

const slides = heroSlides.map((s) => ({ ...s, w: works.find((w) => w.slug === s.slug)! }));
const HOLD = 7000;

/* Five broad, slightly wavering brush strokes that sweep across the canvas, alternating direction. */
const strokes = [
  "M -80 70 C 220 40, 520 110, 1080 55",
  "M 1080 205 C 760 240, 380 170, -80 230",
  "M -80 380 C 260 340, 640 420, 1080 365",
  "M 1080 530 C 700 570, 300 500, -80 555",
  "M -80 700 C 300 665, 620 735, 1080 690",
];

function Painted({ slide, id, play }: { slide: (typeof slides)[number]; id: string; play: boolean }) {
  return (
    <svg className={`painted${play ? " is-playing" : ""}`} viewBox="0 0 1000 750" preserveAspectRatio="xMidYMid slice" role="img" aria-label={slide.w.alt}>
      <defs>
        <filter id={`${id}-rough`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.09" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="60" />
        </filter>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="750">
          <g filter={`url(#${id}-rough)`} fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="200">
            {strokes.map((d, n) => (
              <path key={n} d={d} pathLength={1} className="painted__stroke" style={{ animationDelay: `${n * 0.32}s` }} />
            ))}
          </g>
          <rect className="painted__fill" width="1000" height="750" fill="#fff" />
        </mask>
      </defs>
      <image
        href={slide.w.src}
        width="1000"
        height="750"
        preserveAspectRatio="xMidYMid slice"
        mask={`url(#${id}-mask)`}
      />
    </svg>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  // stagger the intro once fonts/first paint are in
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const go = (n: number) => {
    if (n === i) return;
    setPrev(i);
    setI(n);
  };

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go((i + 1) % slides.length), HOLD);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused]);

  // spotlight + parallax follow the pointer (or drift slowly on touch)
  useEffect(() => {
    const el = root.current!;
    let raf = 0, tx = 0.62, ty = 0.38, x = tx, y = ty;
    const t0 = performance.now();
    const fine = matchMedia("(pointer: fine)").matches;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
    };
    const tick = (now: number) => {
      if (!fine && !still) {
        const t = (now - t0) / 1000;
        tx = 0.6 + Math.sin(t * 0.35) * 0.25;
        ty = 0.4 + Math.cos(t * 0.27) * 0.15;
      }
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--px", `${(x - 0.5).toFixed(4)}`);
      el.style.setProperty("--py", `${(y - 0.5).toFixed(4)}`);
      raf = requestAnimationFrame(tick);
    };
    if (fine) el.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  const s = slides[i];
  const first = "Ayokunle".split("");
  const last = "Doherty".split("");

  return (
    <section ref={root} className={`hero${ready ? " is-ready" : ""}`} aria-label="Introduction" data-theme="dark">
      <div className="hero__wall" aria-hidden />

      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="pulse" aria-hidden /> Fine artist · Commissions open
          </p>
          <h1 className="hero__title" aria-label="Ayokunle Doherty">
            <span className="hero__line" aria-hidden>
              {first.map((c, n) => (
                <span key={n} className="char" style={{ transitionDelay: `${0.15 + n * 0.045}s` }}>
                  {c}
                </span>
              ))}
            </span>
            <span className="hero__line hero__line--em" aria-hidden>
              {last.map((c, n) => (
                <span key={n} className="char" style={{ transitionDelay: `${0.5 + n * 0.045}s` }}>
                  {c}
                </span>
              ))}
            </span>
          </h1>
          <p className="hero__lede">
            Paintings and drawings of rivers at dusk, fruit on the table and faces that look straight back. Charcoal, pastels, oil and
            acrylic.
          </p>
          <div className="hero__actions">
            <a href="#gallery" className="btn btn--light">
              Enter the gallery <span aria-hidden>→</span>
            </a>
            <a href="#commissions" className="btn btn--ghost">
              Commission a piece
            </a>
          </div>
        </div>

        <div className="hero__hang" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <span className="hero__lamp" aria-hidden />
          <button className="hero__frame" onClick={() => openWork(s.slug)} data-cursor="View" aria-label={`View ${s.w.title}`}>
            <span className="hero__canvas">
              {/* the painting underneath stays put while the next one is brushed on top */}
              {prev !== null && <Painted key={`p-${slides[prev].slug}`} slide={slides[prev]} id={`hp${prev}`} play={false} />}
              <Painted key={`c-${s.slug}-${i}`} slide={s} id={`hc${i}`} play />
            </span>
          </button>

          <div className="hero__plaque">
            <div>
              <span className="hero__plaque-n">No. {String(i + 1).padStart(2, "0")}</span>
              <span className="hero__plaque-title">{s.w.title}</span>
              <span className="hero__plaque-meta">
                {s.w.medium}
                {s.w.size ? ` · ${s.w.size}` : ""}
              </span>
            </div>
            <button className="hero__next" onClick={() => go((i + 1) % slides.length)} data-cursor="Paint">
              <span className="hero__next-ring" key={`${i}-${paused}`} style={paused ? { animation: "none" } : { animationDuration: `${HOLD}ms` }} />
              <span className="sr-only">Paint the next work</span>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M4 12a8 8 0 0 1 13.7-5.6M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6M4 20v-5h5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <p className="hero__hand" aria-hidden>
            <svg viewBox="0 0 120 60">
              <path d="M110 8 C 80 10, 40 18, 22 46 M22 46 l 2 -14 M22 46 l 13 -5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            hung tonight: {String(i + 1).padStart(2, "0")} of {String(slides.length).padStart(2, "0")}
          </p>

          <figure className="hero__mini hero__mini--a" aria-hidden>
            <Image src="/works/oranges.webp" alt="" width={1440} height={1920} sizes="140px" />
          </figure>
          <figure className="hero__mini hero__mini--b" aria-hidden>
            <Image src="/works/charcoal-portrait.webp" alt="" width={632} height={720} sizes="160px" />
          </figure>
        </div>
      </div>

      <a href="#statement" className="hero__scroll" aria-label="Scroll to the introduction">
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden />
      </a>

      <svg className="edge edge--bottom" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 60 L0 34 C 40 30, 70 38, 110 31 S 190 22, 240 30 S 330 40, 380 29 S 470 18, 520 27 S 610 39, 670 30 S 760 20, 820 28 S 900 41, 960 33 S 1050 22, 1110 30 S 1200 40, 1260 29 S 1350 21, 1400 31 L 1440 28 L1440 60 Z" />
      </svg>
    </section>
  );
}
