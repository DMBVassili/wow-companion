# Jeu de données (seed)

Fichiers concernés : `api/src/seed-data.ts` et `api/src/seed.ts`.

## À quoi ça sert

Les migrations créent les tables, mais elles sont **vides**. Le **seed** (« graine ») remplit les tables de **catalogue** avec les données de départ : factions, races, classes, ensembles de règles, serveurs, métiers.

## Pourquoi on fait ça

Un `Character` ne stocke pas le texte « Humain » : il **pointe vers une ligne** de la table `races`. Sans cette ligne, impossible de créer un personnage, et la liste déroulante du formulaire serait vide.

```
Formulaire « créer un personnage »
   │  liste des races  ←  table `races`  ←  remplie par le seed
   ▼
Choix « Humain »  →  le personnage enregistre le lien vers la ligne « Humain »
```

## Pourquoi un script plutôt que des `INSERT` à la main

- **Reproductible** : machine neuve, poste du formateur, ou base effacée avec `docker compose down -v` : une commande remet tout en place.
- **Versionné** : le catalogue est dans Git comme le reste du code.
- **Sans erreur de saisie** : les mêmes données partout.
- **Relançable** : quand le jeu évolue (un nouveau métier), on ajoute la ligne dans les données et on relance, sans doublon.

## Seed ou migration

| | Migration | Seed |
|---|---|---|
| Gère | la **structure** (tables, colonnes, contraintes) | le **contenu** (les lignes) |
| Exemple | « crée la table `races` » | « mets-y Humain, Nain, Gnome... » |
| Quand | à chaque évolution du schéma | à l'installation, et quand le catalogue change |

On aurait pu mettre ces données dans une migration. On a préféré un seed relançable, car le catalogue d'un jeu évolue.

## Les deux fichiers

| Fichier | Rôle | Analogie |
|---|---|---|
| `seed-data.ts` | **Quoi** : les listes de données. Des constantes, aucune logique. | la liste de courses |
| `seed.ts` | **Comment** : se connecte, insère dans le bon ordre, évite les doublons, ferme la connexion. | le cuisinier |

Séparer les deux permet de mettre à jour les données sans toucher au code qui les insère.

## Les trois idées à retenir

### 1. Idempotent

Lancer le seed **deux fois** doit donner **le même résultat** qu'une fois. On utilise `upsert` : « insère la ligne, ou mets-la à jour si elle existe déjà ». Pour savoir si elle existe, il faut une **colonne `unique`** (le nom d'une race, d'un métier...). Sans contrainte d'unicité, `upsert` ne sait pas reconnaître un doublon.

Pour `Server`, qui référence un `RuleSet`, on cherche d'abord (`findOneBy`) puis on n'enregistre que s'il n'existe pas.

### 2. L'ordre compte

Une table qui référence une autre ne peut être remplie qu'**après** celle qu'elle référence : `RuleSet` avant `Server`. Sinon la clé étrangère pointe dans le vide.

### 3. Seulement le catalogue

Le seed contient ce qui est **identique pour tout le monde**. Les comptes (`users`) et les personnages (`characters`) sont créés par les utilisateurs via le site : jamais dans le seed.

## Lancer le seed

Dans le conteneur de l'API (avec `--network`) :

```bash
npm run seed
```

Le script `seed` du `package.json` lance `tsx src/seed.ts`. Vérification dans `psql` : un `SELECT * FROM` sur chaque table de catalogue, et relancer le seed ne change pas le nombre de lignes.

## Ajouter une donnée

Exemple : un nouveau métier.

1. Ajouter la ligne dans le tableau concerné de `seed-data.ts`.
2. Relancer `npm run seed`.
3. Vérifier dans `psql`.

Aucune modification de `seed.ts`, aucune migration.

## Tout reconstruire de zéro

Après un `docker compose down -v` (qui efface la base), dans cet ordre :

1. `docker compose up -d db` (hôte)
2. `npm run typeorm -- migration:run -d src/data-source.ts` (conteneur API) : recrée les tables
3. `npm run seed` (conteneur API) : remplit le catalogue

## Pièges

- **Des doublons après deux lancements** : il manque `unique` sur la colonne qui identifie la ligne. Ajoute-le, génère une migration, puis nettoie les doublons.
- **Erreur de clé étrangère** : l'ordre d'insertion est mauvais.
- **`ENOTFOUND db`** : le conteneur n'a pas `--network`.
- **Données fausses dans les listes** : le seed ne vérifie pas que les races ou métiers existent vraiment dans le jeu. Le jeu fait foi, recopie depuis lui.