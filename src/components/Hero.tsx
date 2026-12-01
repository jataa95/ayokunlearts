"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroSlugs, works } from "@/content/site";

const slides = heroSlugs.map((s) => works.find((w) => w.slug === s)!);
const DURATION = 6000;

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [i, paused]);

  const w = slides[i];

  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="kicker">
            <span className="pulse" aria-hidden /> Fine artist · Commissions open
          </p>
          <h1 className="hero__title">
            Ayokunle
            <br />
            <em>Doherty</em>
          </h1>
          <p className="hero__lede">
            Rivers at dusk, fishermen at work, fruit you can almost feel the warmth of. Paintings and drawings in charcoal, pastels, oil and
            acrylic, signed <span className="sig">A.R. Doherty</span>.
          </p>
          <div className="hero__actions">
            <a href="#works" className="btn btn--ink">
              See the works <span aria-hidden>→</span>
            </a>
            <a href="#commissions" className="btn btn--line">
              Commission a piece
            </a>
          </div>
        </div>

        <figure className="hero__art" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="hero__frame">
            {slides.map((s, n) => (
              <Image
                key={s.slug}
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 900px) 92vw, 52vw"
                className={`hero__img${n === i ? " is-active" : ""}`}
                preload={n === 0}
                loading={n === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
          <figcaption className="label">
            <span className="label__n">
              {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <span className="label__title">{w.title}</span>
            <span className="label__meta">
              {w.medium}
              {w.size ? ` · ${w.size}` : ""}
            </span>
            <span className="label__dots" role="tablist" aria-label="Featured works">
              {slides.map((s, n) => (
                <button
                  key={s.slug}
                  role="tab"
                  aria-selected={n === i}
                  aria-label={`Show ${s.title}`}
                  className={n === i ? "is-active" : ""}
                  onClick={() => setI(n)}
                >
                  <span style={n === i && !paused ? { animationDuration: `${DURATION}ms` } : undefined} />
                </button>
              ))}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
