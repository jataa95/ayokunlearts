import Image from "next/image";

export function Reel() {
  return (
    <section className="section reel" aria-labelledby="reel-title">
      <div className="wrap reel__grid">
        <div className="reel__copy" data-reveal>
          <p className="eyebrow">Up close</p>
          <h2 id="reel-title" className="display">
            Every petal, <em>one stroke</em> at a time
          </h2>
          <p className="muted">
            A single red rose on a black ground. Thick paint, visible brushwork, and leaves picked out in three greens. Step closer and the
            canvas shows how it was made.
          </p>
          <figure className="reel__detail">
            <Image src="/works/red-boat-detail.webp" alt="Close crop of the red boat painting: the boat's weathered hull and its reflection in green water." width={1440} height={1440} sizes="(max-width: 900px) 92vw, 30vw" />
            <figcaption>Detail · Untitled (Red Boat)</figcaption>
          </figure>
        </div>
        <div className="reel__phone" data-reveal>
          <video
            src="/media/rose-reel.mp4"
            poster="/media/rose-reel-poster.jpg"
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            aria-label="Short video panning across the finished Red Rose painting on its easel."
          />
          <span className="reel__tag">Red Rose · studio reel</span>
        </div>
      </div>
    </section>
  );
}
