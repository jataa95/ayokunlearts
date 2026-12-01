"use client";

import Image from "next/image";
import { useState } from "react";
import { processSteps as process } from "@/content/site";

export function Process() {
  const [i, setI] = useState(process.steps.length - 1);
  const s = process.steps[i];
  const last = process.steps.length - 1;

  return (
    <section id="process" className="section process">
      <div className="wrap">
        <div className="process__head" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">In the studio</p>
            <h2 className="display">
              From pencil grid <em>to dusk</em>
            </h2>
          </div>
          <p className="process__intro">
            Drag through eight studio photos of <strong>{process.work}</strong>, taken as it came together on the easel.
          </p>
        </div>

        <div className="process__stage" data-reveal>
          <div className="process__frame">
            {process.steps.map((st, n) => (
              <Image
                key={st.src}
                src={st.src}
                alt={`${process.work}, stage ${n + 1}: ${st.label}`}
                fill
                sizes="(max-width: 900px) 94vw, 64vw"
                className={`process__img${n === i ? " is-active" : ""}`}
              />
            ))}
            <span className="process__badge">
              Stage {i + 1} of {process.steps.length}
            </span>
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
                onChange={(e) => setI(Number(e.target.value))}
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
    </section>
  );
}
