# Déploiement Railway

Tout-en-un (frontend + backend) sur le même domaine, HTTPS auto, volume persistant pour la base et les images.

## Étape 1 — Push sur GitHub

Si pas encore fait:

```sh
# Vérifie que tu es dans c:\Users\HP\Desktop\ecomm
git add .
git commit -m "Prepare for Railway deployment"
git branch -M main
```

Crée un repo sur https://github.com/new (privé OK), puis lie-le:

```sh
git remote add origin https://github.com/TON-USER/rayane-ecomm.git
git push -u origin main
```

## Étape 2 — Projet Railway

1. Va sur https://railway.com → **Login with GitHub**
2. **+ New Project** → **Deploy from GitHub repo** → sélectionne ton repo `rayane-ecomm`
3. Railway détecte automatiquement Node + lance `npm install && npm run build` puis `npm start`
4. Attends ~2 min, le 1er déploiement échouera probablement (manque variables d'env et volume)

## Étape 3 — Variables d'environnement

Dans le projet Railway → onglet **Variables** → ajoute:

| Variable | Valeur |
|---|---|
| `NODE_ENV` | `production` |
| `DATA_DIR` | `/data` |
| `JWT_SECRET` | Une longue chaîne aléatoire (ex: `openssl rand -base64 48` en terminal, ou n'importe quoi de 50+ caractères) |

## Étape 4 — Volume persistant (CRITIQUE)

Sinon tu perds toutes les données à chaque redéploiement.

1. Dans le projet → onglet **Settings** ou **Volumes** → **+ Add Volume**
2. **Mount path**: `/data`
3. **Size**: 1 GB suffit largement
4. Save → ça déclenche un redéploiement

## Étape 5 — Domain

Onglet **Settings** → section **Networking** → **Generate Domain** → tu obtiens une URL `https://rayane-ecomm-production.up.railway.app`

C'est tout. Visite l'URL → ton site est en ligne avec HTTPS.

## Premier compte admin

1. Va sur ton site → footer → **Espace admin** → **Créer un compte**
2. Le **premier compte créé est automatiquement admin** (logique bootstrap dans `server/routes/auth.js`)
3. Note bien ton mot de passe — pas de "mot de passe oublié" en place

## Vérifications

- API: `https://ton-domaine.up.railway.app/api/health` doit renvoyer `{"ok":true,...}`
- Frontend: page d'accueil avec produits
- Si erreur 502: regarde **Deployments → View logs** dans Railway

## Coût

Railway donne **5$/mois de crédit gratuit** (renouvelé). Une app comme ça consomme ~1-2$/mois en idle. Tu peux ajouter une carte pour le hobby plan (5$ flat/mois) si tu veux pas penser aux limites.

## Alternatives

- **Fly.io** — même qualité, gratos jusqu'à 3 petites machines, mais CLI obligatoire (`flyctl deploy`)
- **Render** — plus simple mais **filesystem éphémère** sur le free tier (data + uploads perdus à chaque redéploiement) → pas viable pour ce projet
- **Docker n'importe où** — le `Dockerfile` fonctionne sur tout host (DigitalOcean App Platform, Hetzner, VPS perso, etc.)
