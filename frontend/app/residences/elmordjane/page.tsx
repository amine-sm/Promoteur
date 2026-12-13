"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { getPublicPromotion, ApiPromotion } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionCard from "@/components/MotionCard";
import StatusBadge from "@/components/StatusBadge";
import Timeline from "@/components/Timeline";
import Typologie from "@/components/Typologie";
import DayNightGallery from "@/components/DayNightGallery";
import Zoomable from "@/components/Lightbox";
import Contact from "@/components/Contact";
import { getPromotion } from "@/lib/promotions";
import { EM } from "@/lib/elmordjane-images";
import {
  ELMORDJANE,
  ELM_FICHE_FIXE,
  ELM_LEGENDE,
  F3_EM,
  T4_EM,
} from "@/lib/data";

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

const NAV = [
  { href: "#projet", label: "Le projet" },
  { href: "#architecture", label: "Architecture" },
  { href: "#perspectives", label: "Perspectives" },
  { href: "#facades", label: "Élévations" },
  { href: "#logements", label: "Logements" },
];

const P = getPromotion("elmordjane");

const FICHE: [string, string][] = [
  ...(ELMORDJANE.maitreOuvrage
    ? ([["Maître d'ouvrage", ELMORDJANE.maitreOuvrage]] as [string, string][])
    : []),
  ...(ELMORDJANE.adresse
    ? ([["Adresse", ELMORDJANE.adresse]] as [string, string][])
    : []),
  ...(ELMORDJANE.commune
    ? ([["Commune", ELMORDJANE.commune]] as [string, string][])
    : []),
  ...(ELMORDJANE.niveaux
    ? ([["Niveaux", ELMORDJANE.niveaux]] as [string, string][])
    : []),
  ...ELM_FICHE_FIXE,
  ...(ELMORDJANE.livraison
    ? ([["Livraison prévue", ELMORDJANE.livraison]] as [string, string][])
    : []),
];

const g = (k: keyof typeof EM, alt: string, caption?: string) => ({
  src: EM[k].src,
  w: EM[k].w,
  h: EM[k].h,
  alt,
  caption,
});

const JOUR = [
  g("tour-jour", "Vue d'ensemble de la tour d'angle de jour", "Vue d'ensemble"),
  g(
    "corner-jour",
    "Angle de rue : accès résidence et commerces",
    "Accès résidence & commerces"
  ),
  g(
    "iso-jour",
    "Vue isométrique de la résidence dans son îlot",
    "Implantation dans l'îlot"
  ),
  g("rue-acces", "Vue depuis la rue sur l'accès résidence", "Depuis la rue"),
  g(
    "facade-commerces",
    "Façade du socle commercial et des premiers étages",
    "Socle commercial"
  ),
  g("detail-haut", "Détail des loggias et de l'attique", "Loggias et attique"),
  g("vue-dessus", "Vue plongeante sur la façade et la rue", "Vue plongeante"),
];

const NUIT = [
  g(
    "iso-nuit",
    "Vue isométrique de nuit, façade éclairée",
    "Vue isométrique de nuit"
  ),
  g(
    "corner-nuit",
    "Angle de rue de nuit, enseignes des commerces allumées",
    "Accès & commerces de nuit"
  ),
];

function TailwindCard({
  children,
  caption,
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  caption?: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}) {
  return (
    <MotionCard
      delay={delay}
      direction={direction}
      className="relative overflow-hidden rounded-md border border-[#DDD5C5] bg-[#FFFDF8] p-3.5 shadow-[0_18px_44px_-28px_rgba(11,11,12,0.28)] transition-colors duration-300 hover:border-[#C9A24B] hover:shadow-[0_30px_65px_-26px_rgba(11,11,12,0.4)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#C9A24B] via-[#E0BE6A] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      <div className="overflow-hidden rounded-sm [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover:[&_img]:scale-[1.035]">
        {children}
      </div>
      {caption && (
        <figcaption className="pt-3.5 text-xs leading-relaxed tracking-wide text-[#4a4640] transition-colors duration-300 group-hover:text-[#0B0B0C]">
          {caption}
        </figcaption>
      )}
    </MotionCard>
  );
}

export default function Page() {
  const [livePromotion, setLivePromotion] = useState<ApiPromotion | null>(null);
  useEffect(() => { getPublicPromotion("elmordjane").then(setLivePromotion); }, []);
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
      <Header links={NAV} backLink />

      <main className="elm-page" id="top">
        {/* HERO SPLIT */}
        <section className="elm-hero">
          <div className="elm-hero__grid-bg" aria-hidden="true" />
          <div className="container elm-hero__grid">
            <motion.div
              className="elm-hero__text"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_LUXURY }}
            >
              <div className="elm-hero__meta-top">
                <p className="eyebrow eyebrow--gold">{livePromotion?.surtitle || P.surtitre}</p>
                <StatusBadge statut={livePromotion?.status || P.statut} />
              </div>
              <h1>
                Résidence
                <br />
                <em>ELMORDJANE</em>
              </h1>
              <p className="elm-hero__sub">{livePromotion?.tagline || P.accroche}</p>
              <div className="elm-hero__cta">
                <a
                  href="#logements"
                  className="btn btn--gold transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Voir les logements <span>↗</span>
                </a>
                <a
                  href="#perspectives"
                  className="btn btn--ghost transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Perspectives 3D
                </a>
              </div>
              <div className="elm-hero__kpis">
                <div className="rounded-sm border border-white/10 bg-white/[0.03] px-3.5 py-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#C9A24B]/50">
                  <strong>F3 · T4</strong>
                  <span>Typologies</span>
                </div>
                <div className="rounded-sm border border-white/10 bg-white/[0.03] px-3.5 py-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#C9A24B]/50">
                  <strong>Angle</strong>
                  <span>Double façade</span>
                </div>
                <div className="rounded-sm border border-white/10 bg-white/[0.03] px-3.5 py-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#C9A24B]/50">
                  <strong>RDC</strong>
                  <span>Commerces &amp; accès</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="elm-hero__tower"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.15, ease: EASE_LUXURY }}
            >
              <div className="elm-hero__tower-frame group transition-all duration-500 hover:border-[#E0BE6A]/70">
                <Image
                  src={EM["tour-jour"].src}
                  alt="Résidence ELMORDJANE, tour d'angle"
                  width={EM["tour-jour"].w}
                  height={EM["tour-jour"].h}
                  priority
                  sizes="(max-width: 900px) 85vw, 480px"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <span className="elm-hero__tower-tag">02 · Tour d&apos;angle</span>
            </motion.div>
          </div>
        </section>

        {/* 01 PROJET */}
        <section id="projet" className="section section--spacious">
          <div className="container">
            <MotionCard hoverLift={false} className="sechead sechead--split">
              <div>
                <p className="eyebrow">01 — Le projet</p>
                <h2>Une tour d&apos;angle au design contemporain</h2>
              </div>
              <p className="sechead__desc">
                Une écriture architecturale franche à la rencontre de deux voies,
                alliant vie commerciale et tranquillité résidentielle.
              </p>
            </MotionCard>

            <div className="elm-split">
              <MotionCard direction="left" hoverLift={false} className="elm-split__copy">
                <p className="lead">
                  Implantée à l&apos;angle de deux rues, la résidence réunit au
                  rez-de-chaussée des commerces et un accès résidence
                  indépendant, puis des logements F3 et T4 sur des étages
                  rythmés par des loggias habillées de bois. Un attique vitré,
                  signé de l&apos;enseigne de la résidence, couronne
                  l&apos;ensemble.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 mt-8">
                  {[
                    { kpi: "F3 · T4", label: "deux typologies de logements" },
                    { kpi: "Angle", label: "double façade sur rue" },
                    { kpi: "Parking", label: "accès dédié en pied d'immeuble" },
                  ].map((stat, i) => (
                    <MotionCard
                      key={stat.kpi}
                      delay={i * 80}
                      className="rounded-sm border border-[#DDD5C5] bg-[#FFFDF8] p-4 shadow-sm transition-colors duration-300 hover:border-[#C9A24B] hover:bg-[#F9F5EC]"
                    >
                      <strong className="block font-serif text-2xl font-medium text-[#0B0B0C]">
                        {stat.kpi}
                      </strong>
                      <span className="mt-1 block text-[11px] leading-snug text-[#7a756c]">
                        {stat.label}
                      </span>
                    </MotionCard>
                  ))}
                </div>
              </MotionCard>

              <TailwindCard
                direction="right"
                delay={100}
                caption="Accès résidence et commerces à l'angle des deux rues"
              >
                <Zoomable
                  src={EM["corner-jour"].src}
                  alt="Angle de rue : accès résidence et commerces"
                  w={EM["corner-jour"].w}
                  h={EM["corner-jour"].h}
                  sizes="(max-width: 900px) 95vw, 560px"
                />
              </TailwindCard>
            </div>

            <div className="elm-block">
              <h3 className="elm-subtitle">Fiche technique</h3>
              <dl className="grid grid-cols-1 overflow-hidden rounded-md border border-[#DDD5C5] bg-[#FFFDF8] sm:grid-cols-2 lg:grid-cols-3">
                {FICHE.map(([k, v], idx) => (
                  <MotionCard
                    key={k}
                    delay={idx * 65}
                    hoverLift={false}
                    className="border-b border-[#DDD5C5] p-5 transition-colors duration-300 hover:bg-[#F9F5EC] sm:border-r"
                  >
                    <dt className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6A3F]">
                      {k}
                    </dt>
                    <dd className="text-sm font-medium text-[#0B0B0C]">{v}</dd>
                  </MotionCard>
                ))}
              </dl>
            </div>

            <MotionCard delay={80} hoverLift={false} className="elm-block">
              <h3 className="elm-subtitle">Avancement du projet</h3>
              <div className="rounded-md border border-[#DDD5C5] bg-[#FFFDF8] p-6 shadow-sm transition-colors duration-300 hover:border-[#C9A24B]/60 sm:p-7">
                <Timeline etapes={liveSteps} />
              </div>
            </MotionCard>
          </div>
        </section>

        {/* 02 ARCHITECTURE */}
        <section id="architecture" className="section section--alt section--spacious">
          <div className="container">
            <MotionCard hoverLift={false} className="sechead sechead--split">
              <div>
                <p className="eyebrow">02 — Architecture</p>
                <h2>Pierre, bois et verre : une façade en strates</h2>
              </div>
              <p className="sechead__desc">
                Chaque matériau joue un rôle précis dans la lecture des volumes,
                du socle actif jusqu&apos;au couronnement vitré.
              </p>
            </MotionCard>

            <div className="elm-split elm-split--center">
              <TailwindCard
                direction="left"
                caption="La tour s'insère entre les immeubles voisins, en retrait des angles de rue"
              >
                <Zoomable
                  src={EM["iso-jour"].src}
                  alt="Vue isométrique de la résidence dans son îlot"
                  w={EM["iso-jour"].w}
                  h={EM["iso-jour"].h}
                  sizes="(max-width: 900px) 95vw, 560px"
                />
              </TailwindCard>

              <MotionCard direction="right" delay={100} hoverLift={false} className="elm-arch-copy">
                <p className="lead">
                  La composition superpose un socle minéral pour les commerces, un
                  corps de logements animé par des loggias en saillie et des
                  bandes verticales de panneaux sombres, puis un attique
                  entièrement vitré.
                </p>
                <ul className="mt-6 grid gap-3 rounded-md border border-[#DDD5C5] bg-[#FFFDF8] p-5 shadow-sm">
                  {ELM_LEGENDE.map((f, idx) => (
                    <motion.li
                      key={f.t}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.07,
                        ease: EASE_LUXURY,
                      }}
                      className="flex items-center gap-3.5 text-sm font-medium text-[#4a4640] transition-transform duration-300 hover:translate-x-1 hover:text-[#0B0B0C]"
                    >
                      <i
                        className="inline-block h-1.5 w-6 flex-none rounded-xs"
                        style={{ background: f.c }}
                      />
                      <span>{f.t}</span>
                    </motion.li>
                  ))}
                </ul>
              </MotionCard>
            </div>
          </div>
        </section>

        {/* 03 PERSPECTIVES */}
        <section id="perspectives" className="section section--dark section--spacious">
          <div className="container">
            <MotionCard hoverLift={false} className="sechead sechead--dark">
              <p className="eyebrow">03 — Perspectives</p>
              <h2>La résidence, de jour comme de nuit</h2>
            </MotionCard>
            <DayNightGallery jour={JOUR} nuit={NUIT} />
            <p className="note note--center" style={{ marginTop: "32px" }}>
              Images non contractuelles — cliquez sur une image pour
              l&apos;agrandir
            </p>
          </div>
        </section>

        {/* 04 ÉLÉVATIONS */}
        <section id="facades" className="section section--spacious">
          <div className="container">
            <MotionCard hoverLift={false} className="sechead sechead--split">
              <div>
                <p className="eyebrow">04 — Élévations</p>
                <h2>Les façades, niveau par niveau</h2>
              </div>
              <p className="sechead__desc">
                Lecture orthogonale des deux façades principales mettant en
                évidence le rythme des loggias et l&apos;articulation du
                soubassement.
              </p>
            </MotionCard>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <TailwindCard
                delay={0}
                caption={
                  <>
                    <strong className="font-semibold text-[#0B0B0C]">
                      Façade accès &amp; parking
                    </strong>{" "}
                    — loggias bois, bande de panneaux, enseigne « Résidence »
                  </>
                }
              >
                <Zoomable
                  src={EM["elevation-residence"].src}
                  alt="Élévation de la façade côté accès résidence et parking"
                  w={EM["elevation-residence"].w}
                  h={EM["elevation-residence"].h}
                  sizes="(max-width: 900px) 90vw, 440px"
                />
              </TailwindCard>

              <TailwindCard
                delay={140}
                caption={
                  <>
                    <strong className="font-semibold text-[#0B0B0C]">
                      Façade commerces
                    </strong>{" "}
                    — soubassement commercial, balcons vitrés, attique ELMORDJANE
                  </>
                }
              >
                <Zoomable
                  src={EM["elevation-elmordjane"].src}
                  alt="Élévation de la façade côté commerces, enseigne ELMORDJANE"
                  w={EM["elevation-elmordjane"].w}
                  h={EM["elevation-elmordjane"].h}
                  sizes="(max-width: 900px) 90vw, 500px"
                />
              </TailwindCard>
            </div>
          </div>
        </section>

        {/* 05 LOGEMENTS */}
        <section id="logements" className="section section--alt section--spacious">
          <div className="container">
            <MotionCard hoverLift={false} className="sechead sechead--split">
              <div>
                <p className="eyebrow">05 — Logements</p>
                <h2>Deux typologies, des plans lisibles</h2>
              </div>
              <p className="sechead__desc">
                Des agencements fonctionnels séparant clairement les espaces de
                réception et les chambres.
              </p>
            </MotionCard>

            <MotionCard
              delay={60}
              className="mb-10 rounded-md border border-[#DDD5C5] bg-[#FFFDF8] p-4 shadow-sm transition-colors duration-300 hover:border-[#C9A24B] sm:p-7"
            >
              <Typologie
                id="f3"
                label="F3"
                eyebrow="Typologie"
                data={liveTypology("F3", F3_EM)}
                plan={EM["f3-plan"]}
                planAlt="Plan coté original du logement F3 de la Résidence El Mordjane"
                vue3d={EM["f3-3d"]}
                vueAlt="Perspective 3D originale du logement F3 de la Résidence El Mordjane"
                note="Plan fourni par le promoteur — surface totale du logement non communiquée dans le document."
              />
            </MotionCard>

            <MotionCard
              delay={120}
              className="rounded-md border border-[#DDD5C5] bg-[#FFFDF8] p-4 shadow-sm transition-colors duration-300 hover:border-[#C9A24B] sm:p-7"
            >
              <Typologie
                id="t4"
                label="T4"
                eyebrow="Typologie"
                data={liveTypology("T4", T4_EM)}
                plan={EM["t4-plan"]}
                planAlt="Plan coté original du logement T4 de la Résidence El Mordjane"
                vue3d={EM["t4-3d"]}
                vueAlt="Perspective 3D originale du logement T4 de la Résidence El Mordjane"
                note="Plan fourni par le promoteur — surface totale du logement non communiquée dans le document."
              />
            </MotionCard>

            <p className="note note--center" style={{ marginTop: "48px" }}>
              Plans meublés à titre indicatif — surfaces en m²
            </p>
          </div>
        </section>

        <Contact
          lines={[
            "Résidence ELMORDJANE",
            "Immeuble d'angle — commerces et logements F3 / T4",
            "Maître d'œuvre : B.E.T Raba Djilali",
          ]}
          subject="Demande d'information — Résidence ELMORDJANE"
        />
      </main>

      <Footer />
    </MotionConfig>
  );
}