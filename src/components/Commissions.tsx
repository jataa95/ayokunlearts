import Image from "next/image";
import { commissionTypes, steps } from "@/content/site";

const tilt = [-2.2, 1.6, -1.2, 2.4];

export function Commissions() {
  return (
    <section id="commissions" className="section commissions">
      <div className="wrap">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Commissions</p>
            <h2 className="display">
              Have something <em>painted for you</em>
            </h2>
          </div>
          <p className="muted">
            A portrait of someone you love, a still life for the dining room, a river scene sized for your wall. Commissions are open in every
            medium.
          </p>
        </div>

        <ul className="pins">
          {commissionTypes.map((t, i) => (
            <li key={t.title} className="pin" data-reveal style={{ ["--tilt" as string]: `${tilt[i]}deg`, transitionDelay: `${i * 80}ms` }}>
              <span className="pin__tape" aria-hidden />
              <div className="pin__img">
                <Image src={t.img} alt="" fill sizes="(max-width: 700px) 80vw, (max-width: 1100px) 44vw, 22vw" />
              </div>
              <h3>{t.title}</h3>
              <p className="small">{t.text}</p>
            </li>
          ))}
        </ul>

        <ol className="steps" data-reveal>
          {steps.map((s) => (
            <li key={s.n} className="step">
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="muted small">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="commissions__cta" data-reveal>
          <p className="hand">ready when you are</p>
          <a href="#contact" className="btn btn--ink">
            Start a commission <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
