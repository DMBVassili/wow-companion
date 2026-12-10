# Docker et Postgres

## À quoi ça sert

Docker fait tourner des programmes (ici **Postgres** et **Node**) dans des **conteneurs** : de petits environnements isolés, identiques partout et jetables. `docker compose` décrit dans un fichier (`docker-compose.yml`) ceux qui doivent tourner ensemble.

## Pourquoi on fait ça

- **Rien à installer** sur la machine : ni Postgres, ni Node.
- **Même environnement pour tout le monde**, formateur compris : même version de Postgres, mêmes réglages.
- **Jetable** : si tout est cassé, on supprime le conteneur et on repart propre.
- **Proche de la production** : plus tard, l'API et le front tourneront eux aussi dans des conteneurs.

## Ce qu'il y a dans le projet

### `docker-compose.yml` : le service `db`

- Image `postgres:17`, version fixée pour éviter les mauvaises surprises lors d'une mise à jour.
- `POSTGRES_USER`, `POSTGRES_PASSWORD` et `POSTGRES_DB` sont lus dans le `.env` de la racine.
- Port `5432:5432` : la base est joignable depuis la machine.
- Un **volume nommé** monté sur `/var/lib/postgresql/data` : les données survivent à l'arrêt ou à la suppression du conteneur. Sans volume, tout serait perdu à chaque `docker compose down`.

### Deux fichiers `.env`

| Fichier | Lu par | Contient |
|---|---|---|
| `.env` (racine) | `docker compose` | les identifiants de Postgres |
| `api/.env` | l'API, via `dotenv` | `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT` |

Pourquoi deux : le conteneur Node ne monte que le dossier `api/`, il ne voit donc pas le `.env` de la racine. Les identifiants de la base doivent être **identiques** des deux côtés.

Ces fichiers ne sont **jamais versionnés** (`.gitignore`). On versionne des `.env.example` qui contiennent les noms des variables avec de fausses valeurs.

### Node dans un conteneur

Node n'est pas installé sur la machine. On ouvre un conteneur jetable depuis le dossier concerné :

```bash
docker run -u 1000:1000 --rm -w /app -v $(pwd):/app --network wow-companion_default -p 3000:3000 -it node:24-slim bash
```

| Option | Rôle |
|---|---|
| `-u 1000:1000` | les fichiers créés appartiennent à ton utilisateur, pas à root |
| `--rm` | le conteneur est supprimé quand on en sort (le code reste sur le disque) |
| `-w /app` | dossier de travail dans le conteneur |
| `-v $(pwd):/app` | monte le dossier courant dans `/app` : tes fichiers et `node_modules` restent chez toi |
| `--network wow-companion_default` | rejoint le réseau de la base (nécessaire pour l'API, pas pour le front) |
| `-p 3000:3000` | rend le port 3000 du conteneur accessible depuis la machine |
| `-it ... bash` | terminal interactif |
| `node:24-slim` | image Node 24 allégée, version fixée |

Pour le front : même commande depuis `web/`, avec `-p 4200:4200` et sans `--network`, puis `npm start -- --host 0.0.0.0` dans le conteneur.

Pourquoi `node:24-slim` et pas `node:slim` : le tag `slim` suit la dernière version de Node et peut changer d'un jour à l'autre. Angular 22 demande au minimum Node 22.12.

### Le réseau

Chaque conteneur a son propre `localhost`. Depuis le conteneur de l'API, `localhost` désigne le conteneur lui-même, **pas la base**. Les conteneurs d'un même réseau se joignent par le **nom du service** : l'API se connecte donc à `db` (`DB_HOST=db`).

Le réseau créé par compose s'appelle `<nom du dossier>_default`, ici `wow-companion_default`. Pour vérifier : `docker network ls`.

### Deux types de terminaux

| Terminal | On y lance |
|---|---|
| **Hôte** (la machine) | `git`, `docker compose`, `docker run`, l'éditeur |
| **Conteneur** (`docker run ... bash`) | `npm`, `npx`, `ng`, `tsx`, `vitest`, les commandes TypeORM |

Quand une commande échoue en disant qu'elle ne connaît pas `docker` ou `npm`, on est presque toujours dans le mauvais terminal.

## Commandes utiles

```bash
docker compose up -d db                              # démarrer la base seule
docker compose ps                                    # voir ce qui tourne
docker compose logs -f db                            # lire les logs de la base
docker compose exec db psql -U <user> -d <base>      # ouvrir psql dans la base
docker compose down                                  # arrêter (les données restent)
docker compose down -v                               # arrêter ET effacer les données
docker network ls                                    # retrouver le nom du réseau
```

Dans `psql` : `\dt` liste les tables, `\d nom_table` détaille une table, `\q` quitte.

## Pièges rencontrés

- **`ENOTFOUND db` ou `ECONNREFUSED`** : la base ne tourne pas, ou le conteneur de l'API n'a pas `--network`, ou `DB_HOST` n'est pas `db`.
- **`password authentication failed`** : Postgres fixe le mot de passe à sa **première** initialisation. Changer le `.env` après coup ne change rien. Solution en développement : `docker compose down -v` puis `docker compose up -d db` (efface les données).
- **`down -v` efface tout** : à ne jamais lancer sur une base qui contient des données qu'on veut garder.
- **Le front est inaccessible depuis le navigateur** : il manque `-p 4200:4200` ou `--host 0.0.0.0`.
