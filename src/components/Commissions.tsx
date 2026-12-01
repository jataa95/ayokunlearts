import Image from "next/image";
import { commissionTypes, steps } from "@/content/site";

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

        <ul className="types">
          {commissionTypes.map((t, i) => (
            <li key={t.title} className="type" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="type__img">
                <Image src={t.img} alt="" fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 23vw" />
              </div>
              <h3>{t.title}</h3>
              <p className="muted small">{t.text}</p>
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
      </div>
    </section>
  );
}
