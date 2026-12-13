"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { getPublicPromotion, ApiPromotion } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionCard from "@/components/MotionCard";
import Typologie from "@/components/Typologie";
import StatusBadge from "@/components/StatusBadge";
import Timeline from "@/components/Timeline";
import { getPromotion } from "@/lib/promotions";
import Zoomable from "@/components/Lightbox";
import { Icon } from "@/components/Icons";
import ScrollProgress from "@/components/ScrollProgress";
import CountUp from "@/components/CountUp";
import {
  PROJECT,
  FICHE,
  ATOUTS,
  QUARTIER,
  PROFILS,
  FACADE_POINTS,
  SOCLE,
  T2,
  F3,
  INTERIEURS,
  FINITIONS,
  PRESTATIONS,
} from "@/lib/data";

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

const NAV = [
  { href: "#projet", label: "Le projet" },
  { href: "#situation", label: "Situation" },
  { href: "#architecture", label: "Architecture" },
  { href: "#commerces", label: "Commerces" },
  { href: "#logements", label: "Logements" },
  { href: "#interieurs", label: "Intérieurs" },
  { href: "#prestations", label: "Prestations" },
];

const P = getPromotion("bir-el-djir");

function Chapter({
  number,
  eyebrow,
  title,
  description,
  light = false,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <MotionCard
      hoverLift={false}
      className={`res-chapter ${light ? "res-chapter--light" : ""}`}
    >
      <div className="res-chapter__number">{number}</div>
      <div className="res-chapter__copy">
        <p className="res-kicker">{eyebrow}</p>
        <h2>{title}</h2>
        {description && (
          <p className="res-chapter__description">{description}</p>
        )}
      </div>
    </MotionCard>
  );
}

function ImageCaption({ children }: { children: ReactNode }) {
  return <figcaption className="res-caption">{children}</figcaption>;
}

function FrameCard({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}) {
  return (
    <MotionCard
      delay={delay}
      direction={direction}
      className={`group rounded-sm transition-shadow duration-500 hover:shadow-[0_26px_60px_-28px_rgba(17,19,17,0.35)] [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover:[&_img]:scale-[1.025] ${className}`}
    >
      {children}
    </MotionCard>
  );
}

export default function Page() {
  const [livePromotion, setLivePromotion] = useState<ApiPromotion | null>(null);
  useEffect(() => { getPublicPromotion("bir-el-djir").then(setLivePromotion); }, []);
  const liveSteps = livePromotion?.steps?.map((x) => ({ t:x.title, d:x.description || "", state:x.state })) || P.etapes;
  const liveTypology = (label:string, fallback:any) => {
    const t = livePromotion?.typologies?.find((x) => x.label.toUpperCase() === label);
    if (!t) return fallback;
    let highlights:string[] = [];
    try { highlights = Array.isArray(t.highlights) ? t.highlights : JSON.parse(t.highlights || "[]"); } catch {}
    return { surface:t.surface == null ? fallback.surface : Number(t.surface).toFixed(2).replace(".", ","), pieces:t.rooms?.length ? t.rooms.map((r) => [r.room_name, r.surface == null ? "—" : Number(r.surface).toFixed(2).replace(".", ",")]) : fallback.pieces, texte:t.description || fallback.texte, points:highlights.length ? highlights : fallback.points };
  };
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Header links={NAV} backLink />

      <main className="residence-page" id="top">
        {/* HERO */}
        <section className="res-hero">
          <Image
            src="/images/vue-aerienne.jpg"
            alt="Vue aérienne de la résidence R+9 à Bir El Djir"
            fill
            priority
            sizes="100vw"
            className="res-hero__image"
          />
          <div className="res-hero__overlay" />
          <div className="res-hero__grid" aria-hidden="true" />
          <div className="res-hero__index">01 / RÉSIDENCE BIR EL DJIR</div>

          <motion.div
            className="container res-hero__content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_LUXURY }}
          >
            <div className="res-hero__eyebrow">
              <span className="res-live-dot" />
              <span>Catalogue immobilier · Oran, Algérie</span>
            </div>
            <div className="res-hero__status">
              <StatusBadge statut={livePromotion?.status || P.statut} />
            </div>
            <h1>
              L&apos;architecture
              <em>du quotidien.</em>
            </h1>
            <p className="res-hero__lead">
              Une résidence contemporaine pensée autour de l&apos;habitat, des
              commerces et de la vie urbaine.
            </p>
            <div className="res-hero__actions">
              <a href="#logements" className="res-button res-button--gold">
                Explorer les logements <span aria-hidden="true">↗</span>
              </a>
              <a href="#contact" className="res-text-link">
                Parler du projet <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>

          <div className="res-hero__bottom">
            <div className="rounded-xs transition-colors duration-300 hover:text-[#e3c896]">
              <span className="res-meta-label">Maître d&apos;ouvrage</span>
              <strong>{PROJECT.maitreOuvrage}</strong>
            </div>
            <div className="rounded-xs transition-colors duration-300 hover:text-[#e3c896]">
              <span className="res-meta-label">Adresse du projet</span>
              <strong>{PROJECT.adresse}</strong>
              <small>{PROJECT.commune}</small>
            </div>
            <a href="#projet" className="res-scroll-cue">
              <span>Défiler pour découvrir</span>
              <i />
            </a>
          </div>
        </section>

        {/* 01 / PROJET */}
        <section id="projet" className="res-section res-intro">
          <div className="container">
            <Chapter
              number="01"
              eyebrow="Le projet"
              title="Une adresse. Plusieurs façons de vivre."
              description="Un immeuble mixte qui associe espaces commerciaux, logements et stationnement dans une composition architecturale contemporaine."
            />

            <div className="res-intro__layout">
              <MotionCard direction="left" hoverLift={false}>
                <div className="res-intro__visual group overflow-hidden">
                  <Image
                    src="/images/facade-portrait.jpg"
                    alt="Façade de la résidence R+9"
                    width={774}
                    height={906}
                    sizes="(max-width: 900px) 100vw, 48vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <div className="res-image-stamp transition-transform duration-300 group-hover:-translate-y-1">
                    <span>R+9</span>
                    <small>
                      Résidence
                      <br />
                      contemporaine
                    </small>
                  </div>
                  <p className="res-image-note">Bir El Djir · Oran</p>
                </div>
              </MotionCard>

              <MotionCard direction="right" delay={100} hoverLift={false}>
                <div className="res-intro__text">
                  <p className="res-kicker">Une vision urbaine</p>
                  <h3>Habiter, travailler, se retrouver.</h3>
                  <p className="res-body-large">
                    Implanté sur le lot N° 119 B du lotissement 336 lots, le
                    projet associe un socle commercial ouvert sur la rue à des
                    niveaux de logements aux prestations soignées. Le
                    rez-de-chaussée et la mezzanine accueillent commerces et
                    locaux professionnels ; les étages abritent des appartements
                    F2 et F3 desservis par un noyau escalier-ascenseur. Le
                    sous-sol est réservé au stationnement.
                  </p>
                  <a href="#architecture" className="res-underlink">
                    Découvrir l&apos;architecture <span>↗</span>
                  </a>
                </div>
              </MotionCard>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
              {[
                {
                  top: (
                    <>
                      R+<CountUp to={9} />
                    </>
                  ),
                  bottom: (
                    <>
                      Avec mezzanine
                      <br />
                      et sous-sol
                    </>
                  ),
                },
                {
                  top: (
                    <>
                      <CountUp to={2} />
                    </>
                  ),
                  bottom: (
                    <>
                      Logements par
                      <br />
                      étage courant
                    </>
                  ),
                },
                {
                  top: (
                    <>
                      T2 <i className="text-[#9c7638] not-italic">·</i> F3
                    </>
                  ),
                  bottom: (
                    <>
                      Deux typologies
                      <br />
                      de logements
                    </>
                  ),
                },
                {
                  top: (
                    <>
                      55,60 <i className="text-[#9c7638] not-italic">/</i> 86 m²
                    </>
                  ),
                  bottom: (
                    <>
                      Surfaces des
                      <br />
                      appartements
                    </>
                  ),
                },
              ].map((m, idx) => (
                <MotionCard
                  key={idx}
                  delay={idx * 75}
                  className="flex min-h-[144px] flex-col justify-center gap-2 rounded-sm border border-[#181b17]/15 bg-[#fffdf8] px-6 py-5 transition-colors duration-300 hover:border-[#c59b56] hover:bg-[#faf7ef]"
                >
                  <strong className="font-serif text-3xl sm:text-4xl font-normal leading-none text-[#111311]">
                    {m.top}
                  </strong>
                  <span className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-[#5c5e56]">
                    {m.bottom}
                  </span>
                </MotionCard>
              ))}
            </div>

            <div className="res-tech">
              <div className="res-subheading">
                <p className="res-kicker">En un regard</p>
                <h3>Fiche technique</h3>
              </div>
              <dl className="grid grid-cols-1 overflow-hidden rounded-sm border border-[#181b17]/15 bg-[#fffdf8] sm:grid-cols-2 lg:grid-cols-3">
                {FICHE.map(([key, value], idx) => (
                  <MotionCard
                    key={key}
                    delay={idx * 55}
                    hoverLift={false}
                    className="min-h-[112px] border-b border-r border-[#181b17]/15 p-6 transition-colors duration-300 hover:bg-[#faf7ef]"
                  >
                    <dt className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9c7638]">
                      {key}
                    </dt>
                    <dd className="text-sm font-medium leading-relaxed text-[#111311]">
                      {value}
                    </dd>
                  </MotionCard>
                ))}
              </dl>
            </div>

            <MotionCard delay={80} hoverLift={false} className="res-progress">
              <div className="res-subheading">
                <p className="res-kicker">Suivi du chantier</p>
                <h3>Avancement du projet</h3>
              </div>
              <div className="rounded-sm border border-[#181b17]/15 bg-[#fffdf8] p-6 sm:p-8 transition-colors duration-300 hover:border-[#c59b56]/70">
                <Timeline etapes={liveSteps} />
              </div>
            </MotionCard>

            <ul className="res-feature-strip">
              {PRESTATIONS.slice(0, 4).map((item, idx) => (
                <motion.li
                  key={item.k}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: EASE_LUXURY,
                  }}
                  className="group transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="transition-colors duration-300 group-hover:bg-[#c59b56] group-hover:text-[#141714]">
                    <Icon name={item.k} />
                  </span>
                  {item.t}
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* 02 / SITUATION */}
        <section id="situation" className="res-section res-section--sand">
          <div className="container">
            <Chapter
              number="02"
              eyebrow="Situation"
              title="Au cœur de Bir El Djir."
              description="Une implantation au sein d’un secteur urbain vivant, avec une adresse qui conjugue accessibilité, vie de quartier et visibilité."
            />

            <FrameCard>
              <figure className="res-plan-wide">
                <Zoomable
                  src="/images/plan-situation.jpg"
                  alt="Plan de situation du lot N° 119 B à Bir El Djir"
                  w={1536}
                  h={1024}
                  sizes="(max-width: 1200px) 95vw, 1200px"
                />
                <ImageCaption>
                  <span>Plan de situation PS-01 · Échelle 1/2 000</span>
                  <strong>Distances approximatives</strong>
                </ImageCaption>
              </figure>
            </FrameCard>

            <div className="res-location-grid">
              <MotionCard direction="left" hoverLift={false}>
                <div className="res-location-copy">
                  <p className="res-kicker">Une localisation stratégique</p>
                  <h3>La ville à portée de main.</h3>
                  <p className="res-body-large">
                    Au cœur de Bir El Djir, l&apos;une des communes les plus
                    dynamiques de l&apos;agglomération oranaise, le lot N° 119 B
                    bénéficie d&apos;une adresse qui conjugue accessibilité, vie
                    de quartier et visibilité. Un atout majeur pour habiter,
                    entreprendre ou investir.
                  </p>
                  <ul className="res-neighborhood">
                    {QUARTIER.map((item) => (
                      <li
                        key={item.t}
                        className="group transition-colors duration-300 hover:bg-[#fffdf8]/70"
                      >
                        <span className="res-neighborhood__mark transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          ↗
                        </span>
                        <div>
                          <strong>{item.t}</strong>
                          <p>{item.d}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionCard>

              <FrameCard direction="right" delay={100}>
                <figure className="res-map-card">
                  <Image
                    src="/images/carte-oran.jpg"
                    alt="Localisation du projet à l'échelle de l'agglomération d'Oran"
                    width={448}
                    height={237}
                    sizes="(max-width: 900px) 100vw, 42vw"
                  />
                  <ImageCaption>
                    <span>Agglomération d&apos;Oran</span>
                    <strong>Bir El Djir</strong>
                  </ImageCaption>
                </figure>
              </FrameCard>
            </div>

            <div className="res-advantages">
              {ATOUTS.map((item, index) => (
                <MotionCard key={item.t} delay={index * 80} hoverLift={false}>
                  <article className="res-advantage group transition-colors duration-300 hover:bg-[#fffdf8]/80">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{item.t}</h3>
                      <p>{item.d}</p>
                    </div>
                    <i aria-hidden="true">↗</i>
                  </article>
                </MotionCard>
              ))}
            </div>

            <div className="res-audience">
              <p className="res-kicker">Un projet pour plusieurs usages</p>
              <div className="res-audience__grid">
                {PROFILS.map((item, index) => (
                  <MotionCard
                    key={item.t}
                    delay={index * 100}
                    className="rounded-sm bg-[#faf7ef]/70 p-4 transition-colors duration-300 hover:bg-[#f4efe3]"
                  >
                    <article>
                      <span>0{index + 1}</span>
                      <h3>{item.t}</h3>
                      <p>{item.d}</p>
                    </article>
                  </MotionCard>
                ))}
              </div>
            </div>

            <FrameCard delay={80}>
              <figure className="res-plan-wide res-plan-wide--secondary">
                <Zoomable
                  src="/images/plan-situation-schema.jpg"
                  alt="Plan schématique du terrain, du rond-point El Qods et des immeubles voisins"
                  w={2000}
                  h={1414}
                  sizes="(max-width: 1200px) 95vw, 1200px"
                />
                <ImageCaption>
                  <span>Plan de situation schématique</span>
                  <strong>Secteur du rond-point El Qods</strong>
                </ImageCaption>
              </figure>
            </FrameCard>
          </div>
        </section>

        {/* 03 / ARCHITECTURE */}
        <section id="architecture" className="res-section res-architecture">
          <div className="container">
            <Chapter
              number="03"
              eyebrow="Architecture"
              title="Une signature contemporaine."
              description="Une façade structurée en strates, des loggias habillées de bois et un attique vitré qui couronne l’ensemble."
            />

            <FrameCard>
              <figure className="res-architecture__hero">
                <Image
                  src="/images/facade-avenue.jpg"
                  alt="Façade de la résidence le long de l'avenue"
                  width={770}
                  height={573}
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
                <ImageCaption>
                  <span>Perspective sur avenue</span>
                  <strong>Composition architecturale R+9</strong>
                </ImageCaption>
              </figure>
            </FrameCard>

            <div className="res-architecture__details">
              <MotionCard direction="left" hoverLift={false}>
                <div>
                  <p className="res-kicker">Composition des façades</p>
                  <h3>
                    Trois registres.
                    <br />
                    <em>Une même harmonie.</em>
                  </h3>
                  <p className="res-body-large">
                    La composition superpose trois registres : un socle minéral
                    pour les commerces, un corps de logements rythmé par des
                    loggias habillées de bois, et un attique vitré en
                    couronnement.
                  </p>
                  <ul className="res-materials">
                    {FACADE_POINTS.map((item) => (
                      <li
                        key={item.t}
                        className="transition-transform duration-300 hover:translate-x-1"
                      >
                        <i style={{ background: item.c }} />
                        {item.t}
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionCard>

              <FrameCard direction="right" delay={100}>
                <figure className="res-architecture__aerial">
                  <Image
                    src="/images/vue-aerienne.jpg"
                    alt="Vue aérienne de l'attique vitré et de la terrasse"
                    width={770}
                    height={573}
                    sizes="(max-width: 900px) 100vw, 48vw"
                  />
                  <ImageCaption>
                    <span>Vue aérienne</span>
                    <strong>Attique vitré et terrasse</strong>
                  </ImageCaption>
                </figure>
              </FrameCard>
            </div>
            <p className="res-disclaimer">Images non contractuelles</p>
          </div>
        </section>

        {/* 04 / COMMERCES */}
        <section id="commerces" className="res-section res-commercial">
          <div className="container">
            <Chapter
              number="04"
              eyebrow="Socle commercial"
              title="La vie en rez-de-chaussée."
              description="Des vitrines ouvertes sur la rue, un socle actif et une mezzanine qui participent à l’animation du quartier."
              light
            />
            <FrameCard>
              <figure className="res-commercial__image">
                <Image
                  src="/images/socle-commercial.jpg"
                  alt="Socle commercial avec vitrines sur rue et mezzanine vitrée"
                  width={770}
                  height={573}
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
                <ImageCaption>
                  <span>Commerces et mezzanine</span>
                  <strong>Façade active sur rue</strong>
                </ImageCaption>
              </figure>
            </FrameCard>

            <div className="res-commercial__cards">
              {SOCLE.map((item, index) => (
                <MotionCard
                  key={item.t}
                  delay={index * 100}
                  hoverLift={false}
                  className="bg-[#141714] transition-colors duration-300 hover:bg-[#1c201b]"
                >
                  <article className="min-h-[210px] p-8">
                    <span className="font-serif text-2xl italic text-[#e3c896]">
                      0{index + 1}
                    </span>
                    <h3 className="mt-5 mb-3 font-serif text-[28px] font-normal text-white">
                      {item.t}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-white/70">
                      {item.d}
                    </p>
                  </article>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        {/* 05 & 06 / LOGEMENTS & TYPOLOGIES */}
        <section id="logements" className="res-section res-homes">
          <div className="container">
            <Chapter
              number="05"
              eyebrow="Les logements"
              title="Des espaces pensés pour vivre."
              description="Chaque niveau réunit deux typologies autour d’un noyau central escalier-ascenseur, avec une distribution claire entre pièces de jour et espaces nuit."
            />

            <div className="res-floorplan">
              <MotionCard direction="left" hoverLift={false}>
                <div className="res-floorplan__copy">
                  <p className="res-kicker">Étage courant</p>
                  <h3>
                    Deux logements
                    <br />
                    <em>par palier.</em>
                  </h3>
                  <p className="res-body-large">
                    Les pièces de jour s&apos;ouvrent sur la façade principale
                    et ses balcons ; les chambres donnent sur l&apos;arrière, au
                    calme.
                  </p>
                  <div className="res-home-types">
                    <div className="transition-colors duration-300 hover:bg-[#faf7ef]">
                      <span>T2</span>
                      <strong>55,60 m²</strong>
                      <small>1 chambre · séjour · cuisine · balcon</small>
                    </div>
                    <div className="transition-colors duration-300 hover:bg-[#faf7ef]">
                      <span>F3</span>
                      <strong>86,00 m²</strong>
                      <small>
                        2 chambres · séjour · hall séjour · cuisine · balcon
                      </small>
                    </div>
                  </div>
                  <p className="res-disclaimer">
                    Plans meublés à titre indicatif. Surfaces exprimées en m².
                  </p>
                </div>
              </MotionCard>

              <FrameCard direction="right" delay={100}>
                <figure className="res-floorplan__image">
                  <Zoomable
                    src="/images/plan-etage.jpg"
                    alt="Plan de l'étage courant : T2 55,60 m² et F3 86,00 m²"
                    w={1300}
                    h={2540}
                    sizes="(max-width: 900px) 100vw, 45vw"
                  />
                  <ImageCaption>
                    <span>Plan de l&apos;étage courant</span>
                    <strong>Cliquer pour agrandir</strong>
                  </ImageCaption>
                </figure>
              </FrameCard>
            </div>

            <div className="res-axonometry">
              <div className="res-subheading">
                <p className="res-kicker">Lecture des volumes</p>
                <h3>L&apos;étage en trois dimensions.</h3>
              </div>
              <div className="res-axonometry__grid">
                <FrameCard delay={0}>
                  <figure>
                    <Zoomable
                      src="/images/etage-3d.jpg"
                      alt="Étage courant en 3D, T2 et F3 meublés"
                      w={2000}
                      h={1494}
                      sizes="(max-width: 900px) 100vw, 50vw"
                    />
                    <ImageCaption>
                      <span>Vue 3D d&apos;étage</span>
                      <strong>Distribution claire</strong>
                    </ImageCaption>
                  </figure>
                </FrameCard>
                <FrameCard delay={120}>
                  <figure>
                    <Zoomable
                      src="/images/etage-eclate.jpg"
                      alt="Axonométrie éclatée du corps résidentiel"
                      w={1122}
                      h={1402}
                      sizes="(max-width: 900px) 100vw, 50vw"
                    />
                    <ImageCaption>
                      <span>Axonométrie éclatée</span>
                      <strong>Organisation d&apos;un étage type</strong>
                    </ImageCaption>
                  </figure>
                </FrameCard>
              </div>
            </div>

            <div className="res-typology">
              <div className="res-typology__heading">
                <p className="res-kicker">06 — Typologies</p>
                <h3>Choisissez votre espace.</h3>
                <p>
                  Découvrez les plans et les vues 3D des deux configurations
                  proposées.
                </p>
              </div>
              <MotionCard
                delay={60}
                className="mb-8 rounded-sm border border-[#181b17]/15 bg-[#fffdf8] p-4 transition-colors duration-300 hover:border-[#c59b56] sm:p-7"
              >
                <Typologie
                  id="t2"
                  label="T2"
                  eyebrow="Appartement · 55,60 m²"
                  data={liveTypology("T2", T2)}
                  plan={{ src: "/images/plan-t2.jpg", w: 1000, h: 2760 }}
                  planAlt="Plan du logement T2 de 55,60 m²"
                  vue3d={{ src: "/images/t2-3d.jpg", w: 1400, h: 1045 }}
                  vueAlt="Vue 3D du T2 meublé"
                />
              </MotionCard>
              <MotionCard
                delay={120}
                className="rounded-sm border border-[#181b17]/15 bg-[#fffdf8] p-4 transition-colors duration-300 hover:border-[#c59b56] sm:p-7"
              >
                <Typologie
                  id="f3"
                  label="F3"
                  eyebrow="Appartement · 86,00 m²"
                  data={liveTypology("F3", F3)}
                  plan={{ src: "/images/plan-f3.jpg", w: 748, h: 2103 }}
                  planAlt="Plan du logement F3 de 86,00 m²"
                  vue3d={{ src: "/images/f3-3d.jpg", w: 1400, h: 1045 }}
                  vueAlt="Vue 3D du F3 meublé"
                />
              </MotionCard>
            </div>
          </div>
        </section>

        {/* 07 / INTÉRIEURS */}
        <section id="interieurs" className="res-section res-interiors">
          <div className="container">
            <Chapter
              number="07"
              eyebrow="Intérieurs"
              title="Lumière, matières, sérénité."
              description="Des ambiances intérieures présentées autour de lignes sobres, de matières chaleureuses et d’une lumière naturelle."
            />
            <div className="res-gallery">
              {INTERIEURS.map((item, index) => (
                <FrameCard key={item.t} delay={(index % 3) * 80}>
                  <figure className={`res-gallery__item--${index % 4}`}>
                    <Zoomable
                      src={item.src}
                      alt={`${item.t} — ${item.d}`}
                      w={item.w}
                      h={item.h}
                      sizes="(max-width: 900px) 100vw, 50vw"
                    />
                    <ImageCaption>
                      <strong>{item.t}</strong>
                      <span>{item.d}</span>
                    </ImageCaption>
                  </figure>
                </FrameCard>
              ))}
            </div>

            <MotionCard delay={100} hoverLift={false} className="res-finishes">
              <div>
                <p className="res-kicker">Détails &amp; matières</p>
                <h3>L&apos;esprit des finitions.</h3>
              </div>
              <ul>
                {FINITIONS.map((finish) => (
                  <li
                    key={finish}
                    className="transition-transform duration-300 hover:translate-x-1"
                  >
                    {finish}
                  </li>
                ))}
              </ul>
              <p className="res-disclaimer">
                Ambiances indicatives ; le descriptif définitif des prestations
                est fixé par le contrat de vente.
              </p>
            </MotionCard>
          </div>
        </section>

        {/* 08 / PRESTATIONS */}
        <section id="prestations" className="res-section res-services">
          <div className="container">
            <Chapter
              number="08"
              eyebrow="Confort & prestations"
              title="Le confort dans chaque détail."
              description="Les équipements et prestations annoncés pour accompagner le confort au quotidien, la sécurité et la durabilité du bâtiment."
            />
            <div className="grid grid-cols-1 overflow-hidden rounded-sm border-l border-t border-[#181b17]/15 bg-[#fffdf8] md:grid-cols-2 lg:grid-cols-3">
              {PRESTATIONS.map((item, index) => (
                <MotionCard
                  key={item.k}
                  delay={(index % 3) * 70}
                  hoverLift={false}
                  className="group relative min-h-[235px] border-b border-r border-[#181b17]/15 p-8 transition-colors duration-300 hover:bg-[#f5f1e7]"
                >
                  <article>
                    <span className="mb-6 grid h-[46px] w-[46px] place-items-center rounded-full border border-[#c59b56] text-[#9c7638] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#c59b56] group-hover:text-[#141714]">
                      <Icon name={item.k} />
                    </span>
                    <span className="absolute right-7 top-8 font-serif text-xl italic text-[#9e9b90] transition-colors duration-300 group-hover:text-[#9c7638]">
                      0{index + 1}
                    </span>
                    <h3 className="mb-2.5 font-serif text-[25px] font-normal text-[#111311]">
                      {item.t}
                    </h3>
                    <p className="max-w-[38ch] text-[13px] leading-relaxed text-[#5c5e56]">
                      {item.d}
                    </p>
                  </article>
                </MotionCard>
              ))}
            </div>
            <p className="res-disclaimer res-disclaimer--center">
              Prestations indicatives
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="res-contact">
          <div className="res-contact__texture" aria-hidden="true" />
          <div className="container res-contact__inner">
            <MotionCard direction="left" hoverLift={false}>
              <div className="res-contact__intro">
                <p className="res-kicker">Une question sur le projet ?</p>
                <h2>
                  Parlons de
                  <br />
                  <em>votre futur espace.</em>
                </h2>
                <p>
                  Contactez le bureau d’études pour obtenir davantage
                  d’informations sur cette promotion immobilière.
                </p>
              </div>
            </MotionCard>
            <MotionCard direction="right" delay={100} hoverLift={false}>
              <div className="res-contact__panel">
                <p className="res-kicker">Maîtrise d&apos;œuvre</p>
                <h3>B.E.T RABA DJILALI</h3>
                <p className="res-contact__role">
                  Architecte agréé — Agrément {PROJECT.agrement}
                </p>
                <div className="res-contact__details">
                  <div>
                    <span>Localisation</span>
                    <strong>{PROJECT.commune}</strong>
                  </div>
                  <div>
                    <span>Téléphone</span>
                    <strong>{PROJECT.tel}</strong>
                  </div>
                  <div>
                    <span>E-mail</span>
                    <strong>{PROJECT.email}</strong>
                  </div>
                </div>
                <div className="res-contact__actions">
                  <a
                    className="res-button res-button--gold"
                    href={`tel:${PROJECT.telHref}`}
                  >
                    Appeler le bureau <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="res-button res-button--outline"
                    href={`mailto:${PROJECT.email}?subject=${encodeURIComponent(
                      "Demande d'information — Promotion R+9 Bir El Djir"
                    )}`}
                  >
                    Envoyer un e-mail
                  </a>
                </div>
                <div className="res-contact__project">
                  <span>Le projet</span>
                  <p>
                    Promotion immobilière R+9 avec mezzanine, parking en
                    sous-sol et commerces en RDC.
                  </p>
                  <small>
                    {PROJECT.adresse}, {PROJECT.commune}
                  </small>
                </div>
              </div>
            </MotionCard>
          </div>
        </section>
      </main>

      <Footer />
    </MotionConfig>
  );
}
