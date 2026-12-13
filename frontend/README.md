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

## Connexion au backend MySQL / Express

Le frontend utilise `lib/api.ts` comme client API central. Il ne se connecte **jamais directement à MySQL** : toutes les lectures et écritures passent par le backend Express.

1. Démarrer le backend sur `http://localhost:4000` et vérifier `http://localhost:4000/api/health`.
2. Copier `.env.example` vers `.env.local`.
3. Vérifier la valeur : `NEXT_PUBLIC_API_URL=http://localhost:4000/api`.
4. Installer puis démarrer : `npm install` puis `npm run dev`.

Fonctions connectées : liste des résidences depuis MySQL, statut et étapes depuis l'API, détail public, formulaire de contact enregistré dans `contact_messages`, connexion administrateur JWT, tableau de bord, suivi des messages et téléversement des photos.

Administration : `/admin/login`, puis `/admin`. Le compte administrateur doit être créé côté backend avec le script `scripts/create-admin.js`.

En production, remplacer l'URL locale par l'URL HTTPS du backend dans `.env.local` / les variables d'environnement de l'hébergement. Ne jamais mettre les identifiants MySQL ou `JWT_SECRET` dans le frontend.
