"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const SRC = "/works/red-boat-detail.webp";
const ZOOM = 2.6;

/** A jeweller's loupe over a painting, plus the studio reel of the rose. */
export function UpClose() {
  const box = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const move = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };

  return (
    <section className="section upclose" aria-labelledby="upclose-title">
      <div className="wrap upclose__grid">
        <div className="upclose__copy" data-reveal>
          <p className="eyebrow">Up close</p>
          <h2 id="upclose-title" className="display">
            Look closer, <em>the paint talks</em>
          </h2>
          <p className="muted">
            On screen a painting is a picture. On the wall it is ridges of paint, dabs of yellow in the leaves, a boat&apos;s worn hull. Move
            the loupe over the canvas, or watch a rose come off the easel.
          </p>

          <div
            ref={box}
            className="loupe"
            data-cursor=""
            onPointerMove={move}
            onPointerDown={move}
            onPointerLeave={(e) => e.pointerType === "mouse" && setLens(null)}
            style={{ touchAction: "none" }}
          >
            <Image src={SRC} alt="Untitled (Red Boat): a red wooden boat under a leaning tree on a green lake." fill sizes="(max-width: 900px) 92vw, 44vw" draggable={false} />
            {lens && (
              <span
                className="loupe__lens"
                aria-hidden
                style={{
                  left: lens.x,
                  top: lens.y,
                  backgroundImage: `url(${SRC})`,
                  backgroundSize: `${lens.w * ZOOM}px ${lens.h * ZOOM}px`,
                  backgroundPosition: `${-(lens.x * ZOOM - 90)}px ${-(lens.y * ZOOM - 90)}px`,
                }}
              />
            )}
            {!lens && <span className="loupe__hint hand">hover or touch to magnify</span>}
          </div>
        </div>

        <div className="upclose__reel" data-reveal>
          <div className="reel">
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
          </div>
          <p className="hand upclose__cap">Red Rose, fresh off the easel</p>
        </div>
      </div>
    </section>
  );
}
