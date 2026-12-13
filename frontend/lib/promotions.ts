import { EM } from "@/lib/elmordjane-images";

export type Statut = "preparation" | "travaux" | "livre";

export const STATUTS: Record<Statut, { label: string }> = {
  preparation: { label: "En préparation" },
  travaux: { label: "En cours de travaux" },
  livre: { label: "Livré" },
};

export type Etape = { t: string; d: string; state: "done" | "current" | "next" };

export type Promotion = {
  slug: string;
  nom: string;
  surtitre: string;
  accroche: string;
  commune?: string;
  statut: Statut;
  image: { src: string; w: number; h: number; alt: string };
  chiffres: { v: string; l: string }[];
  etapes: Etape[];
};

const etapes = (state: [Etape["state"], Etape["state"], Etape["state"], Etape["state"]]): Etape[] => [
  { t: "Conception & études", d: "Plans, façades, perspectives", state: state[0] },
  { t: "Permis de construire", d: "Instruction du dossier", state: state[1] },
  { t: "Lancement des travaux", d: "Gros œuvre puis second œuvre", state: state[2] },
  { t: "Livraison", d: "Remise des clés", state: state[3] },
];

/* ► Modifier ici le statut et l'avancement : "done" | "current" | "next" */
export const PROMOTIONS: Promotion[] = [
  {
    slug: "bir-el-djir",
    nom: "Résidence 1",
    surtitre: "Promotion R+9 · Bir El Djir",
    accroche: "Un immeuble mixte au cœur de Bir El Djir : commerces en rez-de-chaussée, mezzanine professionnelle et appartements T2 / F3 aux étages.",
    commune: "Bir El Djir — Oran",
    statut: "preparation",
    image: { src: "/images/vue-aerienne.jpg", w: 770, h: 573, alt: "Résidence 1 — vue aérienne au coucher du soleil" },
    chiffres: [{ v: "R+9", l: "mezzanine & sous-sol" }, { v: "T2 · F3", l: "55,60 et 86,00 m²" }, { v: "Parking", l: "en sous-sol" }],
    etapes: etapes(["done", "current", "next", "next"]),
  },
  {
    slug: "elmordjane",
    nom: "Résidence ELMORDJANE",
    surtitre: "Immeuble d'angle · Commerces & logements",
    accroche: "Une tour d'angle contemporaine : commerces et accès résidence en pied d'immeuble, loggias habillées de bois, attique vitré en couronnement.",
    statut: "preparation",
    image: { src: EM["corner-jour"].src, w: EM["corner-jour"].w, h: EM["corner-jour"].h, alt: "Résidence ELMORDJANE — angle de rue, accès résidence et commerces" },
    chiffres: [{ v: "F3 · T4", l: "logements aux étages" }, { v: "Commerces", l: "en rez-de-chaussée" }, { v: "Parking", l: "accès dédié" }],
    etapes: etapes(["current", "next", "next", "next"]),
  },
];

export const getPromotion = (slug: string) => PROMOTIONS.find((p) => p.slug === slug)!;
