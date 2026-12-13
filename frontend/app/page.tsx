import Image from "next/image";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StatusBadge from "@/components/StatusBadge";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import ScrollProgress from "@/components/ScrollProgress";

import { PROMOTIONS } from "@/lib/promotions";
import { getPublicPromotions, mediaUrl } from "@/lib/api";
import { EM } from "@/lib/elmordjane-images";

const NAV = [
  { href: "#promotions", label: "Promotions" },
  { href: "#dossier", label: "Le dossier" },
  { href: "#avancement", label: "Avancement" },
];

const DOSSIER = [
  { n: "01", tag: "Visualisation", t: "Perspectives 3D", d: "Façades de jour comme de nuit, vues aériennes et rendus d'ambiance haute définition pour découvrir chaque projet.", icon: "◈" },
  { n: "02", tag: "Architecture", t: "Plans & surfaces", d: "Plans cotés de chaque typologie, surfaces détaillées pièce par pièce et agencements pour mieux se projeter.", icon: "⌘" },
  { n: "03", tag: "Qualité", t: "Prestations", d: "Matériaux, équipements et finitions présentés avec transparence pour comprendre la qualité des projets.", icon: "✧" },
  { n: "04", tag: "Transparence", t: "Avancement", d: "Un suivi des étapes administratives, architecturales et techniques, de la conception jusqu'à la livraison.", icon: "↗" },
];

export default async function Home() {
  const apiPromotions = await getPublicPromotions();
  const promotions = apiPromotions.length ? apiPromotions.map((p) => {
    const fallback = PROMOTIONS.find((x) => x.slug === p.slug) || PROMOTIONS[0];
    const cover = p.cover_image || p.media?.find((m) => m.is_cover)?.image_url || p.media?.[0]?.image_url;
    return { ...fallback, slug:p.slug, nom:p.name, surtitre:p.surtitle || fallback.surtitre, accroche:p.tagline || fallback.accroche, commune:p.commune || undefined, statut:p.status, image: cover ? { ...fallback.image, src:mediaUrl(cover) } : fallback.image, etapes:p.steps?.length ? p.steps.map((x) => ({t:x.title,d:x.description || "",state:x.state})) : fallback.etapes };
  }) : PROMOTIONS;
  return (
    <>
      <ScrollProgress />
      <Header links={NAV} />

      <main id="top" className="arch-main">

        {/* HERO */}
        <section className="hero hero--home hero--luxury">
          <Image
            src={EM["corner-nuit"].src}
            alt="Résidence El Mordjane - Perspective architecturale de nuit"
            fill
            priority
            sizes="100vw"
            className="hero__bg hero__bg--zoom"
          />
          <div className="hero__shade hero__shade--vignette" />
          <div className="hero__grid-lines" aria-hidden="true" />

          <div className="container hero__content hero__content--arch">
            <div className="hero__top-tag">
              <span className="hero__dot" />
              <p className="eyebrow eyebrow--gold">L'art de vivre autrement</p>
            </div>

            <h1 className="hero__title">
              Des projets à découvrir
              <span className="hero__title-accent">avant leur construction</span>
            </h1>

            <p className="hero__sub">
              Découvrez nos programmes immobiliers à travers des perspectives
              architecturales, des plans détaillés et des dossiers techniques
              complets. Imaginez aujourd'hui votre futur espace de vie.
            </p>

            <div className="hero__meta hero__meta--glass">
              <div className="hero__meta-item">
                <span>Maîtrise d'œuvre</span>
                <strong>B.E.T Raba Djilali</strong>
                <em>Architecte agréé</em>
              </div>
              <div className="hero__meta-divider" />
              <div className="hero__meta-item">
                <span>Nos programmes</span>
                <strong>{promotions.length} résidences</strong>
                <em>Projets immobiliers</em>
              </div>
              <div className="hero__meta-divider" />
              <div className="hero__meta-item">
                <span>Dossiers techniques</span>
                <strong>Accès direct</strong>
                <em>Plans & visuels 3D</em>
              </div>
            </div>

            <div className="hero__cta">
              <a href="#promotions" className="btn btn--gold btn--elevated">
                Explorer les promotions
                <span aria-hidden="true">↗</span>
              </a>
              <a href="#contact" className="btn btn--ghost btn--glass">
                Prendre rendez-vous
              </a>
            </div>
          </div>

          <a href="#promotions" className="hero__scroll" aria-label="Découvrir les promotions">
            <span>Découvrir</span>
            <i />
          </a>

          <div className="hero__bottom-label">
            <span>EL MORDJANE</span>
            <span>IMMOBILIER & ARCHITECTURE</span>
          </div>
        </section>

        {/* INTRO */}
        <section className="section section--spacious intro-section">
          <div className="container">
            <div className="intro-grid">
              <Reveal direction="left">
                <div className="intro-editorial">
                  <p className="eyebrow eyebrow--gold">Notre vision</p>
                  <h2>
                    Imaginer aujourd'hui.
                    <span> Construire demain.</span>
                  </h2>
                </div>
              </Reveal>

              <Reveal direction="right">
                <div className="intro-description">
                  <p className="lead">
                    Chaque projet immobilier mérite une vision claire,
                    une conception réfléchie et une présentation transparente.
                  </p>
                  <p className="muted">
                    À travers nos dossiers de présentation, découvrez
                    l'architecture, les plans, les prestations et les
                    différentes étapes de préparation de nos programmes immobiliers.
                  </p>
                  <a href="#promotions" className="link-gold">
                    Découvrir nos projets
                    <span>→</span>
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="intro-line" />
          </div>
        </section>

        {/* PROMOTIONS */}
        <section id="promotions" className="section section--spacious promotions-section">
          <div className="container">
            <div className="sechead sechead--split">
              <div>
                <p className="eyebrow eyebrow--gold">Nos programmes immobiliers</p>
                <h2>Des résidences pensées pour demain</h2>
              </div>
              <p className="sechead__desc">
                Explorez nos programmes, consultez leurs caractéristiques
                et découvrez leurs dossiers architecturaux et techniques.
              </p>
            </div>

            <div className="promos promos--luxury">
              {promotions.map((p, i) => (
                <Reveal key={p.slug} delay={i * 150}>
                  <Link href={`/residences/${p.slug}`} className="promo promo--luxury">
                    <div className="promo__img promo__img--luxury">
                      <Image
                        src={p.image.src}
                        unoptimized
                        alt={p.image.alt}
                        width={p.image.w}
                        height={p.image.h}
                        sizes="(max-width: 900px) 95vw, 580px"
                      />
                      <div className="promo__badge">
                        <StatusBadge statut={p.statut} />
                      </div>
                      {p.commune && (
                        <div className="promo__loc-pill">
                          <span>📍 {p.commune}</span>
                        </div>
                      )}
                      <div className="promo__image-number">0{i + 1}</div>
                    </div>

                    <div className="promo__body promo__body--luxury">
                      <div className="promo__header">
                        <p className="eyebrow eyebrow--gold">{p.surtitre}</p>
                        <h3>{p.nom}</h3>
                      </div>
                      <p className="promo__txt">{p.accroche}</p>

                      <dl className="promo__facts promo__facts--boxed">
                        {p.chiffres.map((c) => (
                          <div key={`${c.v}-${c.l}`} className="promo__fact-cell">
                            <dt>{c.v}</dt>
                            <dd>{c.l}</dd>
                          </div>
                        ))}
                      </dl>

                      <div className="promo__timeline-wrap">
                        <p className="label">État d'avancement</p>
                        <Timeline etapes={p.etapes} compact />
                      </div>

                      <div className="promo__footer">
                        <span className="promo__cta">
                          Consulter le dossier complet
                          <b>↗</b>
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DOSSIER */}
        <section id="dossier" className="section section--alt dossier-section">
          <div className="container">
            <div className="sechead dossier-head">
              <div>
                <p className="eyebrow">Documentation & transparence</p>
                <h2>Tout pour comprendre un projet en préparation</h2>
              </div>
              <p className="dossier-head__note">
                Chaque résidence dispose d'un dossier permettant de découvrir
                ses caractéristiques architecturales, techniques et visuelles.
              </p>
            </div>

            <div className="dossier-grid">
              {DOSSIER.map((d, i) => (
                <Reveal key={d.n} delay={i * 110}>
                  <article className="dossier-card" data-folio={d.n}>
                    <div className="dossier-card__top">
                      <span className="dossier-card__num">{d.n}</span>
                      <span className="dossier-card__rule" />
                      <span className="dossier-card__tag">Pièce {d.n}</span>
                    </div>
                    <div className="dossier-card__body">
                      <span className="dossier-card__icon">{d.icon}</span>
                      <p className="eyebrow">{d.tag}</p>
                      <h4>{d.t}</h4>
                      <p>{d.d}</p>
                    </div>
                    <div className="dossier-card__foot">
                      <span>Dossier technique</span>
                      <i className="dossier-card__dot" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="dossier-banner">
                <div>
                  <p className="eyebrow eyebrow--gold">Une information complète</p>
                  <h3>Découvrez chaque détail de votre futur projet.</h3>
                  <p>
                    Accédez aux plans, perspectives et informations techniques
                    directement depuis chaque résidence.
                  </p>
                </div>
                <a href="#promotions" className="btn btn--gold">
                  Explorer les dossiers
                  <span>↗</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section section--dark experience-section">
          <div className="container">
            <Reveal>
              <div className="experience-heading">
                <p className="eyebrow eyebrow--gold">L'expérience architecturale</p>
                <h2>
                  L'architecture se découvre
                  <span> dans chaque détail.</span>
                </h2>
                <p>
                  Des premières perspectives aux plans détaillés, explorez
                  les différentes dimensions de nos projets.
                </p>
              </div>
            </Reveal>

            <div className="experience-grid">
              <Reveal direction="left">
                <div className="experience-image experience-image--main">
                  <Image
                    src={EM["corner-nuit"].src}
                    alt="Perspective architecturale de la résidence El Mordjane"
                    width={1200}
                    height={850}
                    sizes="(max-width: 900px) 100vw, 60vw"
                  />
                  <div className="experience-image__caption">
                    <span>01 / ARCHITECTURE</span>
                    <strong>Une vision architecturale</strong>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="right">
                <div className="experience-side">
                  <div className="experience-number">
                    <span>02</span>
                    <span>DESIGN & CONCEPTION</span>
                  </div>
                  <h3>Penser les espaces. Valoriser les volumes.</h3>
                  <p>
                    Découvrez les choix architecturaux et les perspectives
                    qui permettent de mieux comprendre chaque programme immobilier.
                  </p>
                  <a href="#promotions" className="link-gold">
                    Voir les résidences
                    <span>→</span>
                  </a>
                  <div className="experience-side__line" />
                  <div className="experience-quote">
                    <span>“</span>
                    <p>Un projet se dessine avant de prendre vie.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* AVANCEMENT */}
        <section id="avancement" className="section section--spacious">
          <div className="container">
            <div className="sechead sechead--split">
              <div>
                <p className="eyebrow eyebrow--gold">Suivi de projet</p>
                <h2>De la conception à la livraison</h2>
              </div>
              <p className="sechead__desc">
                Retrouvez les différentes étapes de préparation
                et suivez l'évolution de chaque résidence.
              </p>
            </div>

            <div className="grid grid--2 grid--avancement">
              {promotions.map((p, i) => (
                <Reveal key={p.slug} delay={i * 120}>
                  <div className="card card--timeline">
                    <div className="card--timeline__head">
                      <div>
                        <span className="eyebrow">{p.surtitre}</span>
                        <h4>{p.nom}</h4>
                      </div>
                      <StatusBadge statut={p.statut} />
                    </div>
                    <div className="card--timeline__body">
                      <Timeline etapes={p.etapes} />
                    </div>
                    <div className="card--timeline__foot">
                      <Link href={`/residences/${p.slug}`} className="link-gold">
                        Voir la fiche de la résidence
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="note-box">
              <p className="note note--center">
                Images et plans non contractuels — le descriptif définitif
                est fixé par le contrat de vente.
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="section section--dark final-cta">
          <div className="container">
            <Reveal>
              <div className="final-cta__inner">
                <div className="final-cta__content">
                  <p className="eyebrow eyebrow--gold">Votre prochain projet commence ici</p>
                  <h2>
                    Et si votre prochain
                    <span> chez-vous commençait ici ?</span>
                  </h2>
                  <p>
                    Découvrez nos programmes immobiliers et contactez-nous
                    pour obtenir davantage d'informations sur les résidences.
                  </p>
                  <div className="hero__cta">
                    <a href="#contact" className="btn btn--gold btn--elevated">
                      Contacter notre équipe
                      <span>↗</span>
                    </a>
                    <a href="#promotions" className="btn btn--ghost">
                      Nos promotions
                    </a>
                  </div>
                </div>
                <div className="final-cta__decoration">
                  <span>EL</span>
                  <span>MORDJANE</span>
                  <i />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Contact
          title="Construisons votre prochain projet"
          lines={PROMOTIONS.map((p) => `${p.nom} — ${p.surtitre}`)}
          subject="Demande d'information — Promotions immobilières EL MORDJANE"
        />
      </main>

      <Footer />
    </>
  );
}