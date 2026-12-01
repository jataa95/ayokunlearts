"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import { rooms, works } from "@/content/site";
import { openWork } from "./enquire";

const order = rooms.flatMap((r) => works.filter((w) => w.category === r.category).map((w) => w.slug));
// alternate hang heights so the wall feels hung by hand rather than gridded
const heights = ["h-l", "h-m", "h-s", "h-l", "h-m", "h-l"];
const drops = ["d-0", "d-2", "d-1", "d-0", "d-3", "d-1"];

/**
 * A walk along the gallery wall. On wide screens the section pins and vertical scroll moves the
 * wall sideways; on small screens it is a native swipe strip with snap points.
 */
export function Gallery() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sec = section.current!;
    const tr = track.current!;
    const mq = matchMedia("(min-width: 900px)");
    let raf = 0;
    let distance = 0;

    const measure = () => {
      if (!mq.matches) {
        sec.style.height = "";
        tr.style.transform = "";
        return;
      }
      distance = tr.scrollWidth - innerWidth;
      sec.style.height = `${distance + innerHeight}px`;
      update();
    };
    const roomOf = (x: number) => {
      const marks = Array.from(tr.querySelectorAll<HTMLElement>("[data-room]"));
      let r = 0;
      marks.forEach((m, n) => {
        if (m.offsetLeft - innerWidth * 0.5 <= x) r = n;
      });
      return r;
    };
    const update = () => {
      raf = 0;
      if (mq.matches) {
        const top = sec.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, -top / Math.max(1, distance)));
        const x = p * distance;
        tr.style.transform = `translate3d(${-x}px,0,0)`;
        setProgress(p);
        setRoom(roomOf(x));
      } else {
        const p = tr.scrollLeft / Math.max(1, tr.scrollWidth - tr.clientWidth);
        setProgress(p);
        setRoom(roomOf(tr.scrollLeft));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tr);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    tr.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      tr.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  const jump = (n: number) => {
    const tr = track.current!;
    const mark = tr.querySelectorAll<HTMLElement>("[data-room]")[n];
    if (!mark) return;
    if (matchMedia("(min-width: 900px)").matches) {
      const sec = section.current!;
      const distance = tr.scrollWidth - innerWidth;
      const x = Math.min(distance, Math.max(0, mark.offsetLeft - innerWidth * 0.08));
      window.scrollTo({ top: sec.offsetTop + x, behavior: "smooth" });
    } else {
      tr.scrollTo({ left: mark.offsetLeft - 16, behavior: "smooth" });
    }
  };

  let k = 0;
  return (
    <section ref={section} id="gallery" className="gallery" aria-label="Gallery">
      <div className="gallery__sticky">
        <div className="gallery__head wrap">
          <p className="eyebrow">The gallery</p>
          <p className="gallery__hint hand">{progress < 0.02 ? "scroll to walk the wall →" : "click any painting to look closer"}</p>
        </div>

        <div ref={track} className="gallery__track" data-lenis-prevent-touch>
          {rooms.map((r, ri) => (
            <Fragment key={r.category}>
              <div className="room-card" data-room={ri}>
                <span className="room-card__n">Room {r.numeral}</span>
                <h2 className="room-card__title">{r.title}</h2>
                <p className="room-card__text">{r.text}</p>
                <span className="room-card__count">
                  {works.filter((w) => w.category === r.category).length} works
                </span>
              </div>
              {works
                .filter((w) => w.category === r.category)
                .map((w) => {
                  const n = k++;
                  return (
                    <figure key={w.slug} className={`hung ${heights[n % heights.length]} ${drops[n % drops.length]}`}>
                      <button className="hung__frame" onClick={() => openWork(w.slug, order)} data-cursor="View" aria-label={`View ${w.title}`}>
                        <span className="hung__glow" aria-hidden />
                        <Image src={w.src} alt={w.alt} width={w.w} height={w.h} sizes="(max-width: 900px) 70vw, 34vw" />
                      </button>
                      <figcaption className="wall-label">
                        <span className="wall-label__n">{String(n + 1).padStart(2, "0")}</span>
                        <span className="wall-label__title">{w.title}</span>
                        <span className="wall-label__meta">
                          {w.medium}
                          {w.size ? `, ${w.size}` : ""}
                        </span>
                        {w.hand && <span className="wall-label__hand hand">{w.hand}</span>}
                      </figcaption>
                    </figure>
                  );
                })}
            </Fragment>
          ))}
          <div className="room-card room-card--end">
            <p className="room-card__title">
              See something <em>you love?</em>
            </p>
            <a href="#contact" className="btn btn--ink">
              Enquire <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="gallery__foot wrap">
          <nav className="rooms-nav" aria-label="Gallery rooms">
            {rooms.map((r, n) => (
              <button key={r.category} className={room === n ? "is-active" : ""} onClick={() => jump(n)}>
                <span>{r.numeral}</span> {r.title}
              </button>
            ))}
          </nav>
          <span className="gallery__bar" aria-hidden>
            <span style={{ transform: `scaleX(${progress})` }} />
          </span>
        </div>
      </div>
    </section>
  );
}
