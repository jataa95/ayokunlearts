"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { works } from "@/content/site";
import { enquireAbout, OPEN_WORK_EVENT } from "./enquire";

const all = works.map((w) => w.slug);

export function Lightbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [list, setList] = useState<string[]>(all);
  const [i, setI] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback(
    (d: number) => {
      setZoom(false);
      setI((n) => (n === null ? n : (n + d + list.length) % list.length));
    },
    [list.length],
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      const { slug, list: l } = (e as CustomEvent<{ slug: string; list?: string[] }>).detail;
      const next = l?.length ? l : all;
      setList(next);
      setI(Math.max(0, next.indexOf(slug)));
      setZoom(false);
      dialog.current?.showModal();
      document.documentElement.classList.add("modal-open");
    };
    window.addEventListener(OPEN_WORK_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_WORK_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const el = dialog.current!;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => {
      setI(null);
      document.documentElement.classList.remove("modal-open");
    };
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const w = i === null ? null : works.find((x) => x.slug === list[i]) ?? null;

  const pan = (e: { clientX: number; clientY: number }) => {
    const r = stage.current!.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <dialog ref={dialog} className="lightbox" aria-label={w ? w.title : "Artwork"}>
      {w && (
        <div className="lightbox__inner">
          <div
            ref={stage}
            className={`lightbox__stage${zoom ? " is-zoomed" : ""}`}
            data-cursor={zoom ? "Out" : "Zoom"}
            onPointerMove={zoom ? pan : undefined}
            onClick={(e) => {
              pan(e);
              setZoom((z) => !z);
            }}
          >
            <Image
              key={w.slug}
              src={w.src}
              alt={w.alt}
              width={w.w}
              height={w.h}
              sizes="(max-width: 900px) 100vw, 75vw"
              quality={85}
              style={{ transformOrigin: origin }}
            />
          </div>
          <aside className="lightbox__panel">
            <p className="eyebrow">
              {String((i ?? 0) + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")} · {w.category}
            </p>
            <h3>{w.title}</h3>
            <p className="lightbox__meta">
              {w.medium}
              {w.size ? ` · ${w.size}` : ""}
              {w.commissioned ? " · Commission" : ""}
            </p>
            {w.note && <p className="lightbox__note">{w.note}</p>}
            <p className="lightbox__hint">Click the painting to look closer.</p>
            <a
              className="btn btn--ink btn--sm"
              href="#contact"
              onClick={() => {
                enquireAbout(w.commissioned ? `Something like "${w.title}"` : w.title);
                close();
              }}
            >
              {w.commissioned ? "Commission something similar" : "Enquire about this piece"}
            </a>
            <div className="lightbox__nav">
              <button onClick={() => step(-1)} aria-label="Previous work">←</button>
              <button onClick={() => step(1)} aria-label="Next work">→</button>
            </div>
          </aside>
          <button className="lightbox__close" onClick={close} aria-label="Close">
            <span aria-hidden>×</span>
          </button>
        </div>
      )}
    </dialog>
  );
}
