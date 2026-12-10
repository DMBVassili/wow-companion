# Entités TypeORM

## À quoi ça sert

Une **entité** est une classe TypeScript qui décrit **une table** de la base. Les décorateurs (`@Entity`, `@Column`, `@ManyToOne`...) disent à TypeORM quelles colonnes et quelles relations créer.

## Pourquoi on fait ça

- Le schéma de la base est **dans le code** : versionné avec Git et relu comme le reste.
- Le code est **typé** : `user.email` est un `string`, une faute de frappe est détectée avant l'exécution.
- Les **migrations** sont générées en comparant les entités avec la base réelle (voir `../migrations/README.md`).

## Entités actuelles

| Entité | Table | Rôle |
|---|---|---|
| `User` | `users` | Un compte : email unique, pseudo, hash du mot de passe, date de création |
| `Guild` | `guilds` | Une guilde : nom unique, date de création |
| `GuildMember` | `guild_members` | Le lien utilisateur ↔ guilde, avec le **rôle** (`master`, `officer`, `member`) |

## Entités prévues (version « le site marche pour moi »)

| Entité | Rôle |
|---|---|
| `Faction` | Alliance, Horde |
| `Race`, `WowClass` | Le catalogue du jeu |
| `RuleSet` | Un ensemble de règles (Normal, PvP, RP) |
| `Server` | Une région + un ensemble de règles |
| `Character` | Un personnage, appartenant à un utilisateur |
| `Profession` | Un métier (principal ou secondaire) |
| `CharacterProfession` | Le niveau d'un personnage dans un métier |

Pourquoi `Server` n'est pas un nom de royaume : d'après les annonces de Blizzard, WoW Forever n'a pas de liste de royaumes nommés, on choisit un ensemble de règles et une région. On modélise donc ce qui existe vraiment.

Viendront ensuite, module par module : le roster, les recettes et items, l'hôtel des ventes, la collection.

## Choix de conception à retenir

- **Clé primaire en uuid** (`@PrimaryGeneratedColumn('uuid')`) : un identifiant imprévisible ne révèle ni le nombre d'utilisateurs ni l'ordre d'inscription, contrairement à 1, 2, 3.
- **`type` explicite sur chaque `@Column`** : `tsx` ne génère pas les métadonnées des décorateurs, donc TypeORM ne peut pas deviner le type tout seul.
- **`select: false` sur `passwordHash`** : le hash n'est jamais chargé par défaut, donc jamais renvoyé au front par erreur. On le demande explicitement au moment du login.
- **Le rôle est dans `GuildMember`**, pas dans `User` : un même joueur peut être maître de sa guilde et simple membre d'une autre.
- **`GUILD_ROLES` en `as const`** : la liste des rôles est écrite une seule fois, et le type `GuildRole` en est déduit.
- **`@Unique(['user', 'guild'])`** : un joueur ne peut pas être inscrit deux fois dans la même guilde, la base le garantit.
- **`onDelete: 'CASCADE'`** : supprimer un utilisateur ou une guilde supprime ses liens, pas de lignes orphelines.
- **`@ManyToOne` d'un seul côté au début** : on évite les imports circulaires entre fichiers. On ajoute le `@OneToMany` quand on en a besoin.
- **`!` sur les propriétés** (`id!: string`) : on dit à TypeScript que TypeORM les remplira.

## Ajouter une entité : les 4 étapes

1. Créer `nom.entity.ts` dans ce dossier.
2. L'ajouter au tableau `entities` de `data-source.ts`.
3. Générer la migration (voir `../migrations/README.md`).
4. Relire la migration, la lancer, vérifier avec `\dt` dans `psql`.

## Pièges rencontrés

- **`ColumnTypeUndefinedError`** : il manque le `type` sur une colonne.
- **« No changes in database schema were found »** : l'entité n'est pas dans le tableau `entities`.
- **`findOne({ where: { email: undefined } })`** : TypeORM **ignore** la condition et renvoie la première ligne de la table. On valide toujours les entrées avant d'interroger la base.
