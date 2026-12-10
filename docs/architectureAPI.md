# Architecture de l'API

## À quoi ça sert

Ce dossier contient tout le code de l'API (Node + Express + TypeScript + TypeORM). Il est découpé en **couches**, et chaque couche a **un seul travail**.

## Pourquoi on découpe en couches

- On sait **où chercher** : un bug de règle de gestion, ce n'est pas dans une route.
- On peut **changer une couche sans casser les autres** (par exemple remplacer Express ou changer de base).
- On peut **tester chaque couche séparément** : les règles métier se testent sans base de données ni serveur.

## Le trajet d'une requête

```
Client (Angular)
   │   POST /auth/login
   ▼
app.ts            parse le JSON, active CORS, monte les routes
   ▼
routes/           quelle URL + quelle méthode → quel contrôleur
   ▼
controllers/      lit la requête HTTP, appelle le service, répond (200, 201...)
   ▼
services/         logique de l'application + accès à la base (repositories TypeORM)
   │     └── business/   règles métier pures, appelées par les services
   ▼
entities/ → Postgres

   ← middlewares/error-handler : toute erreur lancée en route (HttpError → son code, sinon 500)
```

## Carte des fichiers

| Élément | Rôle |
|---|---|
| `index.ts` | Point d'entrée : connecte la base, **puis** lance le serveur |
| `app.ts` | Construit l'application Express et la **exporte**, sans `listen` |
| `data-source.ts` | Configuration TypeORM : connexion, entités, migrations |
| `errors.ts` | La classe `HttpError` (un message + un code HTTP) |
| `entities/` | Les tables décrites en TypeScript |
| `migrations/` | L'historique des modifications du schéma |
| `business/` | Les règles de gestion (fonctions pures + tests) |
| `services/` | La logique : inscription, connexion... |
| `controllers/` | Traduction HTTP ↔ services |
| `routes/` | La carte des URL |
| `middlewares/` | Code qui s'exécute entre la requête et la réponse |

Chaque dossier a son propre `README.md`.

## Pourquoi `app.ts` et `index.ts` sont séparés

`app.ts` crée l'application mais ne démarre rien. `index.ts` la démarre (base de données, puis `listen`). Ainsi les tests d'API (Supertest) peuvent importer `app` et lui envoyer des requêtes **sans ouvrir de port**.

## Pourquoi on se connecte à la base avant de lancer le serveur

Un serveur qui accepte des requêtes alors que la base est injoignable renverrait des erreurs partout. Si la connexion échoue, on affiche l'erreur et on arrête le processus (`process.exit(1)`) : on le voit tout de suite.

## Les erreurs

Les services lancent des `HttpError` (par exemple 409 « email déjà utilisé »). Avec Express 5, une erreur lancée dans un handler asynchrone est transmise automatiquement au middleware d'erreur, qui construit la réponse. Aucun `try/catch` répétitif dans les contrôleurs.

## Variables d'environnement (`api/.env`)

`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` pour la base ; `JWT_SECRET` et `JWT_EXPIRES_IN` pour les tokens ; `PORT` pour le serveur. Détails dans `docs/docker-et-postgres/README.md`.
