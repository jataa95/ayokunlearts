"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { processSteps as process } from "@/content/site";

export function Process() {
  const last = process.steps.length - 1;
  const [i, setI] = useState(0);
  const [touched, setTouched] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const s = process.steps[i];

  const fromPointer = (clientX: number) => {
    const r = frame.current!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setI(Math.round(p * last));
    setTouched(true);
  };

  return (
    <section id="process" className="section process" data-theme="dark">
      <svg className="edge edge--top" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0 L1440 0 L1440 26 C 1390 34, 1340 22, 1290 30 S 1190 40, 1130 29 S 1030 19, 980 28 S 890 39, 830 31 S 730 21, 680 30 S 590 41, 530 32 S 430 20, 380 29 S 290 39, 230 30 S 130 21, 80 30 L 0 27 Z" />
      </svg>
      <div className="wrap">
        <div className="process__head" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">In the studio</p>
            <h2 className="display">
              From pencil grid <em>to dusk</em>
            </h2>
          </div>
          <p className="process__intro">
            Eight photos of <strong>{process.work}</strong> taken on the easel. Drag across the canvas to watch it come together.
          </p>
        </div>

        <div className="process__stage" data-reveal>
          <div
            ref={frame}
            className="process__frame"
            data-cursor="Drag"
            onPointerDown={(e) => {
              dragging.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              fromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (dragging.current || e.pointerType === "mouse") fromPointer(e.clientX);
            }}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            {process.steps.map((st, n) => (
              <Image
                key={st.src}
                src={st.src}
                alt={n === i ? `${process.work}, stage ${n + 1}: ${st.label}` : ""}
                fill
                sizes="(max-width: 900px) 94vw, 64vw"
                className={`process__img${n <= i ? " is-on" : ""}`}
                draggable={false}
              />
            ))}
            <span className="process__badge">
              Stage {i + 1} / {process.steps.length}
            </span>
            {!touched && (
              <span className="process__drag hand" aria-hidden>
                ← drag me →
              </span>
            )}
            <span className="process__marker" style={{ left: `${(i / last) * 100}%` }} aria-hidden />
          </div>

          <div className="process__side">
            <p className="process__step-n">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="process__step-title">{s.label}</h3>
            <p className="process__step-text">{s.text}</p>

            <label className="scrub">
              <span className="sr-only">Painting stage</span>
              <input
                type="range"
                min={0}
                max={last}
                step={1}
                value={i}
                onChange={(e) => {
                  setI(Number(e.target.value));
                  setTouched(true);
                }}
                style={{ ["--p" as string]: `${(i / last) * 100}%` }}
                aria-valuetext={`Stage ${i + 1}: ${s.label}`}
              />
              <span className="scrub__ends" aria-hidden>
                <span>Sketch</span>
                <span>Finished</span>
              </span>
            </label>

            <ol className="process__ticks">
              {process.steps.map((st, n) => (
                <li key={st.label}>
                  <button className={n === i ? "is-active" : ""} onClick={() => setI(n)} aria-label={`Stage ${n + 1}: ${st.label}`}>
                    <Image src={st.src} alt="" width={96} height={72} sizes="96px" />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <svg className="edge edge--bottom" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 60 L0 30 C 50 24, 100 36, 150 29 S 250 19, 300 28 S 400 41, 450 31 S 550 20, 610 29 S 700 40, 760 30 S 860 21, 910 30 S 1010 40, 1070 31 S 1170 20, 1230 29 S 1330 39, 1390 30 L 1440 33 L1440 60 Z" />
      </svg>
    </section>
  );
}
