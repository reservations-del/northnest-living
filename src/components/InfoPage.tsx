import "./InfoPage.css";

export function InfoPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <main className="nn-info">
      <a className="nn-info-brand" href="/">
        ← northnest
      </a>
      <p className="nn-info-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="nn-info-intro">{intro}</p>
      <div className="nn-info-card">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <div className="nn-info-actions">
          <a className="btn btn-primary" href="/plan">
            Plan my trip →
          </a>
          <a
            className="btn btn-ghost"
            href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India."
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
          <a className="btn btn-ghost" href="mailto:info@northnest.in">
            info@northnest.in
          </a>
        </div>
      </div>
      <p className="nn-info-foot">© 2026 Northnest · Jorhat, Assam, India · +91 99540 65459</p>
    </main>
  );
}
