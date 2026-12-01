import { faqs } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" className="section faq">
      <div className="wrap faq__grid">
        <div data-reveal>
          <p className="eyebrow">Questions</p>
          <h2 className="display">
            Good to <em>know</em>
          </h2>
          <p className="muted">Still wondering about something? Ask in the enquiry form below.</p>
        </div>
        <div className="faq__list" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>
                {f.q}
                <span className="faq__icon" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
