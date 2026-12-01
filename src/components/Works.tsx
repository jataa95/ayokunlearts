"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { works, type Category, type Work } from "@/content/site";
import { enquireAbout } from "./enquire";

const filters: ("All" | Category)[] = ["All", "Landscapes", "Still life", "Portraits"];

export function Works() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const list = useMemo(() => (filter === "All" ? works : works.filter((w) => w.category === filter)), [filter]);
  const count = (f: (typeof filters)[number]) => (f === "All" ? works.length : works.filter((w) => w.category === f).length);

  const show = (n: number) => {
    setOpen(n);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setOpen((n) => (n === null ? n : (n + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current: Work | null = open === null ? null : list[open];

  return (
    <section id="works" className="section works">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">The work</p>
          <h2 className="display">
            Light on water, <em>weight</em> in fruit, a face that looks back.
          </h2>
        </div>

        <div className="filters" role="toolbar" aria-label="Filter works" data-reveal>
          {filters.map((f) => (
            <button key={f} className={`chip${filter === f ? " is-active" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
              <sup>{count(f)}</sup>
            </button>
          ))}
        </div>

        <ul className="wall" key={filter}>
          {list.map((w, n) => (
            <li key={w.slug} className="piece" style={{ animationDelay: `${Math.min(n, 8) * 60}ms` }}>
              <button className="piece__btn" onClick={() => show(n)} aria-label={`View ${w.title}`}>
                <span className="piece__img" style={{ aspectRatio: `${w.w} / ${w.h}` }}>
                  <Image src={w.src} alt={w.alt} fill sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 31vw" />
                </span>
                <span className="piece__cap">
                  <span className="piece__title">{w.title}</span>
                  <span className="piece__meta">
                    {w.medium}
                    {w.size ? ` · ${w.size}` : ""}
                  </span>
                  {w.commissioned && <span className="tag">Commission</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label={current ? current.title : "Artwork"} onClick={(e) => e.target === dialog.current && close()}>
        {current && (
          <div className="lightbox__inner">
            <div className="lightbox__img">
              <Image key={current.slug} src={current.src} alt={current.alt} width={current.w} height={current.h} sizes="(max-width: 900px) 94vw, 70vw" quality={85} />
            </div>
            <div className="lightbox__label">
              <p className="eyebrow">
                {String((open ?? 0) + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")} · {current.category}
              </p>
              <h3>{current.title}</h3>
              <p className="lightbox__meta">
                {current.medium}
                {current.size ? ` · ${current.size}` : ""}
                {current.commissioned ? " · Commissioned work" : ""}
              </p>
              {current.note && <p className="lightbox__note">{current.note}</p>}
              <div className="lightbox__actions">
                <a
                  className="btn btn--ink btn--sm"
                  href="#contact"
                  onClick={() => {
                    enquireAbout(current.commissioned ? `Something like "${current.title}"` : current.title);
                    close();
                  }}
                >
                  {current.commissioned ? "Commission something similar" : "Enquire about this piece"}
                </a>
              </div>
              <div className="lightbox__nav">
                <button onClick={() => step(-1)} aria-label="Previous work">
                  ←
                </button>
                <button onClick={() => step(1)} aria-label="Next work">
                  →
                </button>
              </div>
            </div>
            <button className="lightbox__close" onClick={close} aria-label="Close">
              ×
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
