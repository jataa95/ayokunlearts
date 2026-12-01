import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer" data-theme="dark">
      <div className="wrap">
        <p className="footer__sig" aria-hidden>
          A.R. Doherty
        </p>
        <div className="footer__row">
          <p className="small">© {new Date().getFullYear()} {site.name}. All artworks and images © the artist.</p>
          <nav className="footer__nav" aria-label="Footer">
            <a href="#gallery">Gallery</a>
            <a href="#works">Catalogue</a>
            <a href="#commissions">Commissions</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={site.threads} target="_blank" rel="noopener noreferrer">
              Threads
            </a>
          </nav>
          <p className="small">
            Site by{" "}
            <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="u">
              {site.credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
