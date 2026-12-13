# Backend — Promotions immobilières (MySQL)

Backend REST en Node.js / Express / MySQL 8 pour le frontend Next.js fourni. Le seed reprend les informations et les médias présents dans son dossier `public/images`.

## Inclus
- MySQL : promotions, typologies, pièces, étapes d'avancement, caractéristiques, médias, messages de contact, paramètres.
- Authentification JWT pour l'administration (mots de passe hachés avec bcrypt).
- Routes publiques pour afficher les promotions, les fiches détaillées, les paramètres publics et recevoir les contacts.
- Routes d'administration protégées : dashboard, CRUD promotions, CRUD typologies, pièces, galerie, image de couverture, messages et paramètres.
- Multer pour recevoir jusqu'à 20 images/PDF par appel. Les fichiers sont validés et stockés dans `uploads/promotions/:id`.
- Les 35 images du frontend sont fournies dans `uploads/seed` et la galerie est préchargée à l'initialisation.

## Installation Windows / XAMPP
1. Installer Node.js 18+ et démarrer MySQL via XAMPP.
2. Décompresser le ZIP, ouvrir PowerShell dans ce dossier.
3. `npm install`
4. Copier `.env.example` vers `.env`, puis renseigner DB_USER, DB_PASSWORD et JWT_SECRET (secret aléatoire long).
5. `npm run db:init`
6. `npm run admin:create` puis saisir e-mail, nom et mot de passe (12 caractères minimum).
7. `npm run dev`

API : `http://localhost:4000/api/health`

## Routes publiques
- `GET /api/promotions`
- `GET /api/promotions/:slug` — détail + médias + typologies + pièces + étapes + caractéristiques
- `GET /api/settings`
- `POST /api/contact` — JSON : `name, phone, email, subject, message, promotion_slug`

## Authentification admin
- `POST /api/auth/login` — JSON `{ "email": "...", "password": "..." }`; retourne `{ token, admin }`.
- `GET /api/auth/me` — header `Authorization: Bearer TOKEN`.

Toutes les routes `/api/admin/*` nécessitent le JWT et le rôle admin.

## Routes admin
- `GET /api/admin/dashboard`
- `GET|POST /api/admin/promotions`
- `PUT|DELETE /api/admin/promotions/:id`
- `POST /api/admin/promotions/:id/typologies`
- `PUT|DELETE /api/admin/typologies/:id`
- `POST /api/admin/typologies/:id/rooms` — `{ "rooms": [{"room_name":"Séjour","surface":15.1}] }`
- `POST /api/admin/promotions/:id/media` — `multipart/form-data`, champ fichier `files` (un ou plusieurs), champs facultatifs `category`, `typology_id`, `alt_text`.
- `DELETE /api/admin/media/:mediaId`
- `PUT /api/admin/promotions/:id/media/:mediaId/cover`
- `GET /api/admin/messages`
- `PATCH /api/admin/messages/:id` — `{ "status":"in_progress" }` (new, in_progress, answered, archived)
- `DELETE /api/admin/messages/:id`
- `GET|PUT /api/admin/settings`

## Upload côté navigateur
```js
const body = new FormData();
for (const file of files) body.append("files", file);
body.append("category", "plan"); // cover, gallery, plan, 3d, facade, document, other
await fetch(`${API}/admin/promotions/1/media`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body
});
```
Ne pas fixer manuellement `Content-Type` avec FormData : le navigateur ajoute la boundary.

## Connexion au frontend Next.js
Configurer `NEXT_PUBLIC_API_URL=http://localhost:4000/api`. Pour le formulaire contact, envoyer un POST JSON à `/contact`. Les URLs d'images retournées sont relatives à la racine du backend : préfixer avec `http://localhost:4000` dans le frontend.

**Important :** le backend et ses routes sont fournis, mais le frontend joint n'a pas été modifié : ses pages affichent encore leurs données locales et le formulaire contact utilise actuellement `mailto:`. Il faut effectuer l'intégration frontend (fetch vers cette API) et créer les écrans visuels du Dashboard Admin dans Next.js pour utiliser l'administration depuis le navigateur. Les API d'administration sont déjà protégées par JWT.
