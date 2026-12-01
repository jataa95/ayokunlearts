import Image from "next/image";
import { site } from "@/content/site";

export function About() {
  return (
    <section id="studio" className="section about">
      <div className="wrap about__grid">
        <div className="about__art" data-reveal>
          <figure className="about__photo">
            <Image src="/works/fishermens-hour-easel.webp" alt="The Fishermen's Hour, finished, standing on a wooden easel in the studio." width={1440} height={1089} sizes="(max-width: 900px) 92vw, 46vw" />
          </figure>
          <figure className="about__polaroid">
            <Image src="/media/artist.webp" alt="Ayokunle Doherty standing beside a river painting." width={144} height={144} />
            <figcaption className="hand">the artist, with a canvas</figcaption>
          </figure>
          <p className="about__hand hand" aria-hidden>
            the studio easel
            <svg viewBox="0 0 80 40">
              <path d="M4 6 C 20 30, 45 34, 72 20 M72 20 l -12 -2 M72 20 l -5 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </p>
        </div>

        <div className="about__copy" data-reveal>
          <p className="eyebrow">The artist</p>
          <h2 className="display">
            Quiet water, <em>working hands</em>
          </h2>
          <p className="about__lead">
            Ayokunle Doherty is a fine artist working in charcoal, pastels, oil and acrylic, and signs every canvas{" "}
            <span className="sig">{site.signature}</span>.
          </p>
          <p>
            The paintings return again and again to water: creeks walled in by rainforest, canoes poled through morning haze, fishermen
            casting nets as the sun goes down. Alongside them sit still lifes, oranges, onions and roses painted large and close, and
            portraits drawn in charcoal or painted in oil, several of them private commissions.
          </p>
          <dl className="facts">
            <div>
              <dt>Mediums</dt>
              <dd>{site.mediums.join(", ")}</dd>
            </div>
            <div>
              <dt>Subjects</dt>
              <dd>Rivers, still life, portraits</dd>
            </div>
            <div>
              <dt>Follow</dt>
              <dd>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="u">
                  {site.instagramHandle}
                </a>
              </dd>
            </div>
            <div>
              <dt>Commissions</dt>
              <dd className="open">
                <span className="pulse" aria-hidden /> Open
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
