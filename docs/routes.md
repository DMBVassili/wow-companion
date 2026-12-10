# Routes

## À quoi ça sert

Les routes sont la **carte de l'API** : elles associent une méthode HTTP et une URL à un contrôleur. Chaque fichier regroupe les routes d'un même sujet dans un `Router` Express.

## Pourquoi on fait ça

- Ouvrir ce dossier donne **la liste de tout ce que l'API expose**, sans lire un seul contrôleur.
- Un fichier par sujet (`auth`, plus tard `characters`, `guilds`...) garde chaque fichier court.
- C'est ici qu'on **branche les middlewares** sur certaines routes (par exemple la protection par token).

## Comment ça s'assemble

Dans `app.ts`, chaque routeur est monté avec un **préfixe** :

```
app.use('/auth', authRouter)
```

L'URL finale est donc le préfixe + le chemin déclaré dans le routeur : `/auth` + `/login` = `POST /auth/login`.

## Les routes actuelles

| Méthode | URL | Contrôleur | Protégée |
|---|---|---|---|
| POST | `/auth/register` | `registerHandler` | non |
| POST | `/auth/login` | `loginHandler` | non |

## Routes prévues

| Méthode | URL | Rôle | Protégée |
|---|---|---|---|
| GET | `/auth/me` | Renvoyer l'utilisateur connecté | token |
| GET / POST | `/characters` | Lister et créer mes personnages | token |
| PUT / DELETE | `/characters/:id` | Modifier ou supprimer un personnage | token |
| POST | `/characters/:id/professions` | Ajouter un métier à un personnage | token |

## Les tester à la main

```bash
curl -X POST localhost:3000/auth/register -H "Content-Type: application/json" \
  -d '{"email":"test@wow.fr","pseudo":"Arthas","password":"motdepasse1"}'

curl -X POST localhost:3000/auth/login -H "Content-Type: application/json" \
  -d '{"email":"test@wow.fr","password":"motdepasse1"}'
```

À lancer depuis l'hôte : le port 3000 du conteneur est publié avec `-p 3000:3000`.
