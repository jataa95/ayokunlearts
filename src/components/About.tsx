import Image from "next/image";
import { site } from "@/content/site";

export function About() {
  return (
    <section id="studio" className="section about">
      <div className="wrap about__grid">
        <figure className="about__art" data-reveal>
          <Image src="/works/fishermens-hour-easel.webp" alt="The Fishermen's Hour, finished, standing on a wooden easel in the studio." width={1440} height={1089} sizes="(max-width: 900px) 92vw, 46vw" />
          <figcaption>The Fishermen&apos;s Hour, on the studio easel</figcaption>
        </figure>

        <div className="about__copy" data-reveal>
          <p className="eyebrow">The artist</p>
          <h2 className="display">
            Quiet water, <em>working hands</em>
          </h2>
          <div className="about__who">
            <Image src="/media/artist.webp" alt="Ayokunle Doherty standing beside a painting of a river scene." width={144} height={144} className="about__avatar" />
            <div>
              <p className="about__name">{site.name}</p>
              <p className="muted small">
                Signs as {site.signature} · <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>
              </p>
            </div>
          </div>
          <p>
            Ayokunle Doherty is a fine artist working in charcoal, pastels, oil and acrylic. The canvases return again and again to water:
            creeks walled in by rainforest, canoes poled through morning haze, fishermen casting nets as the sun goes down.
          </p>
          <p>
            Alongside the landscapes sit still lifes, oranges, onions and roses painted large and close, and portraits drawn in charcoal or
            painted in oil, several of them private commissions.
          </p>
          <dl className="facts">
            <div>
              <dt>Practice</dt>
              <dd>Fine art, painting &amp; drawing</dd>
            </div>
            <div>
              <dt>Mediums</dt>
              <dd>{site.mediums.join(", ")}</dd>
            </div>
            <div>
              <dt>Subjects</dt>
              <dd>Rivers, still life, portraits</dd>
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
