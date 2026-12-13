import { PROJECT } from "@/lib/data";

export default function Contact({
  title = "Le projet",
  lines,
  subject,
}: {
  title?: string;
  lines: string[];
  subject: string;
}) {
  return (
    <section id="contact" className="section section--dark contact">
      <div className="container">
        <p className="eyebrow eyebrow--gold">Maîtrise d&apos;œuvre</p>
        <h2 className="contact__title">B.E.T RABA DJILALI</h2>
        <p className="contact__sub">Architecte agréé — Agrément {PROJECT.agrement}</p>

        <div className="grid grid--2 contact__grid">
          <div>
            <h4 className="label">Contact</h4>
            <p>Bir El Djir — Oran</p>
            <p><a href={`tel:${PROJECT.telHref}`}>Tél. {PROJECT.tel}</a></p>
            <p><a href={`mailto:${PROJECT.email}`}>{PROJECT.email}</a></p>
            <div className="hero__cta" style={{ marginTop: 24 }}>
              <a className="btn btn--gold" href={`tel:${PROJECT.telHref}`}>
                Appeler
                <span aria-hidden="true">↗</span>
              </a>
              <a
                className="btn btn--ghost"
                href={`mailto:${PROJECT.email}?subject=${encodeURIComponent(subject)}`}
              >
                Écrire un e-mail
              </a>
            </div>
          </div>

          <div>
            <h4 className="label">{title}</h4>
            {lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}