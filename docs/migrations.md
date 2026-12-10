# Migrations

## À quoi ça sert

Une migration est un **fichier qui modifie le schéma de la base** (créer une table, ajouter une colonne...) et qui sait aussi **défaire** cette modification. TypeORM garde la liste de celles déjà exécutées dans la table `migrations`.

## Pourquoi on fait ça

- **`synchronize: false`** : TypeORM ne modifie jamais le schéma tout seul. Sinon, un simple changement d'entité pourrait supprimer des colonnes, et leurs données, au démarrage.
- **Historique** : chaque changement de schéma est un fichier versionné avec Git. On sait ce qui a changé et quand.
- **Reproductible** : sur une base neuve, rejouer les migrations donne exactement le même schéma partout.
- **Réversible** : on peut annuler la dernière.

## Le principe

```
entités (code)  ──compare──►  base réelle  ──►  fichier de migration  ──run──►  base à jour
```

`migration:generate` ne touche pas à la base : il écrit seulement le fichier. C'est `migration:run` qui l'applique.

## Les commandes

À lancer **dans le conteneur de l'API**, celui qui a `--network` (sinon `db` est introuvable). Le script `typeorm` du `package.json` lance `tsx ./node_modules/typeorm/cli.js`.

```bash
# générer une migration à partir des différences entités / base
npm run typeorm -- migration:generate -d src/data-source.ts src/migrations/<nom>

# appliquer les migrations en attente
npm run typeorm -- migration:run -d src/data-source.ts

# annuler la dernière
npm run typeorm -- migration:revert -d src/data-source.ts

# voir lesquelles sont appliquées
npm run typeorm -- migration:show -d src/data-source.ts
```

Vérification côté hôte : `docker compose exec db psql -U <user> -d <base>`, puis `\dt` (liste des tables) et `\d nom_table` (détail).

## Le déroulé à chaque changement d'entité

1. Modifier ou créer l'entité (et la déclarer dans `data-source.ts`).
2. `migration:generate` avec un nom explicite (`add-password-hash`, `init-personnages`).
3. **Relire le fichier généré** avant de continuer. Si ce n'est pas ce qu'on voulait : le supprimer, corriger l'entité, regénérer.
4. `migration:run`.
5. Vérifier dans `psql`.
6. Commiter **l'entité et la migration ensemble**.

## Lire un fichier de migration

- `up()` : ce qu'on fait à la base (créer une table, ajouter une colonne).
- `down()` : l'opération inverse, utilisée par `migration:revert`.
- Le nom du fichier commence par un horodatage, ce qui fixe l'ordre d'exécution.

## Les migrations du projet

| Migration | Ce qu'elle fait |
|---|---|
| `init` | Crée `users`, `guilds` et `guild_members` |
| `add-password-hash` | Ajoute la colonne `passwordHash` à `users` |

D'autres s'ajoutent à chaque module (personnages, métiers...).

## Règles d'or

- **Ne jamais modifier une migration déjà exécutée ou déjà partagée.** On en crée une nouvelle.
- **Toujours relire avant de lancer.**
- **Colonne `NOT NULL` sur une table qui contient déjà des lignes** : elle échoue, sauf si on prévoit une valeur par défaut, ou une colonne nullable qu'on remplit ensuite. `passwordHash` est passée parce que la table `users` était vide.
- **Une migration = un changement cohérent**, avec un nom qui dit ce qu'il fait.

## Pièges rencontrés

- **« No changes in database schema were found »** : l'entité n'est pas dans le tableau `entities`, ou le changement est déjà en base.
- **`ENOTFOUND db` / `ECONNREFUSED`** : la base ne tourne pas, ou le conteneur n'a pas `--network`.
- **Une migration lancée par erreur** : `migration:revert` défait la dernière.
