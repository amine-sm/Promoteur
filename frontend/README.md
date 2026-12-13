# Promotion immobilière R+9 — Bir El Djir (Oran)

Site vitrine Next.js (App Router + TypeScript) réalisé à partir du catalogue PDF.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

- `app/page.tsx` : la page (toutes les sections du catalogue)
- `app/globals.css` : styles (palette du catalogue : noir, crème, jaune, brun)
- `lib/data.ts` : tous les textes, surfaces et coordonnées → à modifier ici
- `components/` : en-tête, lightbox (zoom plans/images), animations, icônes
- `public/images/` : visuels extraits du PDF

## Portfolio de promotions

- `/` : accueil avec les cartes de promotions (statut « En préparation », avancement)
- `/residences/bir-el-djir` : Résidence 1
- `/residences/elmordjane` : Résidence ELMORDJANE

Pour modifier un statut ou une étape : `lib/promotions.ts`.
Pour compléter ELMORDJANE (maître d'ouvrage, adresse, niveaux, livraison) : `lib/data.ts` → `ELMORDJANE`.
Pour ajouter une résidence : ajouter une entrée dans `lib/promotions.ts` et une page dans `app/residences/<slug>/page.tsx`.
