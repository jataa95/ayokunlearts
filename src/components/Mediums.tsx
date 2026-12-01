import Image from "next/image";

const items = [
  { name: "Charcoal", src: "/works/charcoal-portrait.webp", pos: "50% 40%", line: "Portraits drawn in light and shadow." },
  { name: "Pastels", src: "/works/oranges.webp", pos: "40% 30%", line: "Soft pastel over acrylic, for skin of fruit." },
  { name: "Oil", src: "/works/beyond-the-bend.webp", pos: "50% 70%", line: "Rivers, creeks and the people on them." },
  { name: "Acrylic", src: "/works/red-onion.webp", pos: "50% 75%", line: "Flat, bold grounds and crisp edges." },
];

export function Mediums() {
  return (
    <section className="mediums" aria-label="Mediums">
      <div className="wrap mediums__grid">
        {items.map((m, i) => (
          <div className="medium" key={m.name} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="medium__swatch">
              <Image src={m.src} alt="" fill sizes="(max-width: 700px) 45vw, 22vw" style={{ objectPosition: m.pos }} />
            </div>
            <div>
              <h2 className="medium__name">{m.name}</h2>
              <p className="medium__line">{m.line}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
