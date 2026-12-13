export const PROJECT = {
  maitreOuvrage: "KHELIFA CHAABANE",
  architecte: "B.E.T Raba Djilali",
  agrement: "N° 23526/14/19 L",
  adresse: "Lot N° 119 B, Lotissement 336 lots",
  commune: "Bir El Djir — Oran",
  tel: "05 49 90 03 66",
  telHref: "+213549900366",
  email: "architecteradj@gmail.com",
};

export const FICHE: [string, string][] = [
  ["Maître d'ouvrage", "KHELIFA CHAABANE"],
  ["Nature du projet", "Promotion immobilière en R+9 avec mezzanine"],
  ["Adresse", "Lot N° 119 B, Lotissement 336 lots"],
  ["Commune", "Bir El Djir — Wilaya d'Oran"],
  ["Sous-sol", "Parking"],
  ["Rez-de-chaussée", "Commerces"],
  ["Mezzanine", "Locaux commerciaux et professionnels"],
  ["Étages", "Logements T2 (55,60 m²) et F3 (86,00 m²)"],
  ["Maître d'œuvre", "B.E.T Raba Djilali — Architecte agréé"],
];

export const ATOUTS = [
  { t: "Accessibilité", d: "À environ 330 m du rond-point El Qods, avec une liaison rapide vers le boulevard structurant." },
  { t: "Desserte du terrain", d: "Terrain en bordure de voie carrossable ; accès au parking en sous-sol directement depuis la rue." },
  { t: "Visibilité commerciale", d: "Façade sur rue dans un secteur passant, idéale pour les commerces du RDC et de la mezzanine." },
  { t: "Gabarit compatible", d: "Plusieurs immeubles R+10 existent alentour : le R+9 s'insère dans la silhouette du quartier." },
  { t: "Équipements de proximité", d: "Mosquée El Qods, Archimède School, services et commerces : un quartier équipé et habité." },
  { t: "Réseaux (VRD)", d: "Tissu urbain constitué : voirie, AEP, assainissement, électricité et gaz à proximité." },
];

export const QUARTIER = [
  { t: "Connectivité", d: "À environ 330 m du rond-point El Qods, nœud de distribution du quartier, et à proximité immédiate du boulevard structurant de l'est d'Oran." },
  { t: "Vie de quartier", d: "Mosquée El Qods, Archimède School, agences de services et commerces de proximité : l'essentiel est accessible à pied." },
  { t: "Secteur en plein essor", d: "Zone urbaine dense de l'est d'Oran, déjà marquée par des immeubles R+10 : un quartier constitué, recherché pour l'habitat comme pour l'activité." },
  { t: "Proche du front de mer", d: "Un cadre de vie méditerranéen, entre la ville et la mer, qui valorise durablement le bien." },
];

export const PROFILS = [
  { t: "Résidents", d: "Un quotidien simplifié : commerces, école et mosquée à proximité, accès rapide au réseau routier." },
  { t: "Commerçants", d: "Une vitrine sur rue dans un secteur passant, à quelques minutes à pied d'un nœud de circulation majeur." },
  { t: "Investisseurs", d: "Un quartier constitué et recherché, porté par une forte demande en logements et en locaux commerciaux." },
];

export const FACADE_POINTS = [
  { c: "#9a6b3f", t: "Bardage bois vertical et loggias à sous-faces bois" },
  { c: "#1b1b1a", t: "Bande verticale en lames sombres" },
  { c: "#e6e0d6", t: "Cadre en enduit clair et garde-corps vitrés" },
  { c: "#e0a91c", t: "Bandeau jaune signalant la mezzanine" },
];

export const SOCLE = [
  { t: "Rez-de-chaussée", d: "Locaux commerciaux à grandes vitrines, en pied d'immeuble, sur un socle habillé de pierre claire veinée." },
  { t: "Mezzanine", d: "Plateaux vitrés adaptés aux activités professionnelles : cabinet médical, bureaux, showroom." },
  { t: "Accès & parking", d: "Hall d'entrée des logements indépendant des commerces ; stationnement des résidents en sous-sol." },
];

export const T2 = {
  surface: "55,60",
  pieces: [["Séjour", "15,10"], ["Cuisine", "12,50"], ["Chambre", "15,20"], ["Sanitaire", "4,23"], ["Dégagement", "15,15"], ["Balcon", "3,70"]],
  texte: "Un deux-pièces en longueur : cuisine ouverte sur le balcon, séjour dans son prolongement, puis la partie nuit avec chambre, dressing et salle d'eau.",
  points: ["Cuisine ouverte avec comptoir et accès au balcon", "Séjour dans le prolongement", "Chambre avec dressing, salle d'eau à proximité"],
};

export const F3 = {
  surface: "86,00",
  pieces: [["Séjour", "16,75"], ["Hall séjour", "7,83"], ["Cuisine", "13,34"], ["Chambre 1", "14,00"], ["Chambre 2", "13,05"], ["Salle de bains", "3,12"], ["WC", "2,04"], ["Dégagement", "7,16"], ["Balcon", "3,23"]],
  texte: "Une partie jour en façade — séjour, hall séjour et grande cuisine — et une partie nuit au calme, avec deux chambres et des sanitaires séparés.",
  points: ["Séjour sur balcon et hall séjour", "Grande cuisine avec coin repas", "Deux chambres, salle de bains et WC séparés"],
};

export const INTERIEURS = [
  { src: "/images/interieur-sejour.jpg", w: 1672, h: 941, t: "Séjour", d: "Grande baie sur le balcon, faux plafond à éclairage indirect" },
  { src: "/images/interieur-chambre.jpg", w: 1672, h: 941, t: "Chambre", d: "Placards intégrés, sol effet marbre, ambiance chaleureuse" },
  { src: "/images/interieur-cuisine.jpg", w: 1536, h: 1024, t: "Cuisine", d: "Linéaire équipé, fours encastrés, coin repas en bois clair" },
  { src: "/images/interieur-sdb.jpg", w: 1199, h: 1312, t: "Salle d'eau", d: "Douche vitrée, meuble vasque suspendu" },
];

export const FINITIONS = [
  "Sols en grès cérame grand format, effet marbre",
  "Faux plafonds avec éclairage LED intégré",
  "Grandes baies vitrées, menuiseries de teinte sombre",
  "Cuisine aménagée, façades mates et plan de travail clair",
  "Faïence murale effet pierre dans les pièces d'eau",
];

export const PRESTATIONS = [
  { k: "heat", t: "Chauffage central", d: "Une chaleur douce et homogène dans toutes les pièces durant l'hiver." },
  { k: "ac", t: "Climatisation", d: "Un confort thermique optimal pendant les mois chauds." },
  { k: "park", t: "Parking en sous-sol", d: "Stationnement sécurisé pour les résidents, avec accès direct depuis la rue." },
  { k: "win", t: "Fenêtres double vitrage", d: "Isolation thermique et acoustique renforcée, pour des économies d'énergie au quotidien." },
  { k: "gem", t: "Matériaux de premier choix", d: "Revêtements, menuiseries et équipements sanitaires sélectionnés pour leur qualité et leur durabilité." },
  { k: "lift", t: "Ascenseur", d: "Desserte de tous les niveaux, du parking en sous-sol jusqu'aux étages." },
];

/* ===== Résidence ELMORDJANE ===== */
/* ► Renseigner ici les informations manquantes : elles apparaissent automatiquement sur la page. */
export const ELMORDJANE: { maitreOuvrage?: string; adresse?: string; commune?: string; niveaux?: string; livraison?: string } = {
  maitreOuvrage: undefined, // ex. "NOM PRÉNOM"
  adresse: undefined,       // ex. "Lot N° …, …"
  commune: undefined,       // ex. "Oran"
  niveaux: undefined,       // ex. "R+10 avec mezzanine"
  livraison: undefined,     // ex. "T4 2028"
};

export const ELM_FICHE_FIXE: [string, string][] = [
  ["Nature du projet", "Immeuble d'angle — commerces et logements"],
  ["Rez-de-chaussée", "Commerces et accès résidence indépendant"],
  ["Accès véhicules", "Accès parking dédié"],
  ["Logements", "Typologies F3 et T4"],
  ["Façades", "Pierre claire, bardage bois, panneaux sombres, garde-corps vitrés"],
  ["Couronnement", "Attique vitré et enseigne « Résidence ELMORDJANE »"],
  ["Statut", "En préparation"],
  ["Maître d'œuvre", "B.E.T Raba Djilali — Architecte agréé"],
];

export const ELM_LEGENDE = [
  { c: "#d8c8a5", t: "Soubassement en pierre claire, vitrines des commerces" },
  { c: "#9a6b3f", t: "Bardage bois vertical dans les loggias" },
  { c: "#3a3835", t: "Panneaux composites sombres en bande verticale" },
  { c: "#9ccbbf", t: "Garde-corps vitrés sur tous les balcons" },
  { c: "#8fb4d6", t: "Attique vitré en couronnement" },
];

export const F3_EM = {
  pieces: [["Séjour", "13,00"], ["Hall", "7,50"], ["Cuisine", "11,20"], ["Chambre 1", "12,40"], ["Chambre 2", "9,50"], ["Sanitaire", "4,00"], ["Balcon", "2,70"]],
  texte: "Un trois-pièces compact : séjour, cuisine, deux chambres et sanitaire, distribués autour d'un hall central, avec balcon.",
  points: ["Hall de distribution de 7,50 m²", "Cuisine séparée de 11,20 m²", "Deux chambres de 12,40 et 9,50 m²"],
};

export const T4_EM = {
  pieces: [["Cuisine + séjour", "25,00"], ["Hall", "6,50"], ["Chambre suite", "17,53"], ["Chambre 2", "12,20"], ["Chambre 3", "14,80"], ["Balcon 1", "3,85"], ["Balcon 2", "4,00"]],
  texte: "Un quatre-pièces généreux : grande pièce de vie ouverte, chambre suite et deux chambres, avec deux balcons.",
  points: ["Cuisine ouverte sur le séjour (25 m²)", "Chambre suite de 17,53 m² avec salle d'eau", "Deux balcons"],
};
