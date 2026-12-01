"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#gallery", label: "Gallery" },
  { href: "#works", label: "Catalogue" },
  { href: "#process", label: "Process" },
  { href: "#studio", label: "Studio" },
  { href: "#commissions", label: "Commissions" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probe = 36;
      const hit = Array.from(document.querySelectorAll<HTMLElement>("[data-theme=dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setDark(hit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}${dark && !open ? " on-dark" : ""}`}>
      <div className="wrap header__inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)} aria-label="Ayokunle Doherty, back to top">
          <span className="brand__name">Ayokunle Doherty</span>
          <span className="brand__dot" aria-hidden />
        </a>
        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn--ink btn--sm header__cta">
          Enquire
        </a>
        <button className="burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="burger__line" />
          <span className="burger__line" />
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          {[...links, { href: "#contact", label: "Enquire" }].map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${i * 40}ms` }}>
              <span className="mobile-menu__n">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
