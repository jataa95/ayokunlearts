"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ENQUIRE_EVENT } from "./enquire";

const kinds = ["Buy an existing work", "Charcoal portrait", "Oil portrait", "Still life", "Landscape", "Something else"];

export function Contact() {
  const [about, setAbout] = useState("");
  const [kind, setKind] = useState(kinds[0]);
  const [sent, setSent] = useState<null | "copied" | "opened">(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const subject = (e as CustomEvent<string>).detail;
      setAbout(subject);
      setKind(subject.startsWith("Something like") ? "Something else" : kinds[0]);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener(ENQUIRE_EVENT, on);
    return () => window.removeEventListener(ENQUIRE_EVENT, on);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hello Ayokunle, my name is ${f.get("name")}.`,
      `I'm interested in: ${kind}${about ? ` (${about})` : ""}.`,
      f.get("size") ? `Size: ${f.get("size")}.` : "",
      f.get("when") ? `Needed by: ${f.get("when")}.` : "",
      String(f.get("message") || ""),
    ].filter(Boolean);
    const text = lines.join("\n");

    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${kind}`)}&body=${encodeURIComponent(text)}`;
      setSent("opened");
      return;
    }
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setSent("opened");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setSent("copied");
    } catch {
      setSent("opened");
    }
    window.open(site.dm, "_blank", "noopener");
  }

  const via = site.email ? "email" : site.whatsapp ? "WhatsApp" : "Instagram";

  return (
    <section id="contact" className="section contact" data-theme="dark">
      <div className="wrap contact__grid">
        <div className="contact__intro" data-reveal>
          <p className="eyebrow eyebrow--light">Enquire</p>
          <h2 className="display">
            Bring a painting <em>home</em>
          </h2>
          <p>
            Ask about an available work or start a commission. Fill in the form and your message opens in {via}, ready to send.
          </p>
          <ul className="contact__links">
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram <span>{site.instagramHandle}</span>
              </a>
            </li>
            <li>
              <a href={site.threads} target="_blank" rel="noopener noreferrer">
                Threads <span>{site.instagramHandle}</span>
              </a>
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={submit} data-reveal>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input ref={nameRef} id="name" name="name" required autoComplete="name" placeholder="Full name" />
          </div>
          <fieldset className="field">
            <legend>I&apos;m interested in</legend>
            <div className="kinds">
              {kinds.map((k) => (
                <label key={k} className={`kind${kind === k ? " is-active" : ""}`}>
                  <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
                  {k}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="about">Work or subject</label>
            <input id="about" name="about" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="e.g. Beyond the Bend, or a portrait of my mother" />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="size">Size (optional)</label>
              <input id="size" name="size" placeholder="e.g. 60 × 90 cm" />
            </div>
            <div className="field">
              <label htmlFor="when">Needed by (optional)</label>
              <input id="when" name="when" placeholder="e.g. March" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} placeholder="Anything else the studio should know" />
          </div>
          <button className="btn btn--light" type="submit">
            Send via {via} <span aria-hidden>→</span>
          </button>
          <p className="form__note" role="status" aria-live="polite">
            {sent === "copied" && "Your message is copied. Paste it into the Instagram chat that just opened."}
            {sent === "opened" && `Finish sending your message in ${via}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
