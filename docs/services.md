# Services

## À quoi ça sert

La couche qui **fait le travail de l'application** : elle appelle les règles métier, parle à la base via les repositories TypeORM, et décide des erreurs à lancer. Elle ne connaît ni `req` ni `res` : elle ignore qu'elle est appelée par une requête HTTP.

## Pourquoi on fait ça

- Un service peut être appelé par un contrôleur aujourd'hui, par un script ou une tâche planifiée demain.
- On peut le tester sans simuler de requêtes HTTP.
- Le contrôleur reste fin : il traduit, il ne réfléchit pas.

## `auth.service.ts`

### `register(input)`

1. Appelle `validateRegistration` ; s'il y a des erreurs, lance une `HttpError` **400**.
2. Cherche un utilisateur avec le même email ; s'il existe, **409**.
3. Hache le mot de passe avec bcrypt.
4. Enregistre l'utilisateur et renvoie `{ id, email, pseudo }`, **jamais le hash**.

### `login(email, password)`

1. Récupère l'utilisateur **en demandant explicitement `passwordHash`** (la colonne est en `select: false`).
2. Si l'utilisateur n'existe pas **ou** si le mot de passe est faux : **401** avec **le même message** dans les deux cas.
3. Signe un JWT.
4. Renvoie `{ token, user: { id, email, pseudo } }`.

## Les notions à retenir

### bcrypt : stocker un mot de passe sans le stocker

- Le **hachage est à sens unique** : on ne peut pas retrouver le mot de passe à partir du hash. À la connexion, on hache la saisie et on compare (`bcrypt.compare`).
- Le **sel** est une chaîne aléatoire ajoutée avant le hachage : deux mots de passe identiques donnent deux hashs différents, ce qui neutralise les tables arc-en-ciel. bcrypt le range **dans le hash lui-même** (le préfixe `$2b$10$...` contient version, coût et sel).
- Le **coût** (ici 10, soit 2^10 tours) rend le calcul volontairement lent pour freiner la force brute.
- Limite connue : bcrypt ne lit que les **72 premiers octets** du mot de passe.

### JWT : prouver qui on est sans session côté serveur

- Un token est composé de trois parties : en-tête, contenu (**payload**), signature.
- Il est **signé, pas chiffré** : n'importe qui peut lire le contenu, mais personne ne peut le modifier sans connaître `JWT_SECRET`. On n'y met donc jamais de secret.
- `sub` (« subject ») contient l'identifiant de l'utilisateur.
- `expiresIn` fixe la durée de validité. Un JWT ne se révoque pas facilement : s'il est volé, il reste utilisable jusqu'à son expiration. D'où une durée courte (`1h`, ou `24h` en développement).
- `JWT_SECRET` vit dans `.env`, jamais dans le code : le code est versionné, quiconque lit le dépôt pourrait forger de faux tokens.

### Le même message d'erreur au login

« Identifiants invalides. » dans les deux cas (email inconnu, mauvais mot de passe) : un attaquant ne peut pas deviner quelles adresses ont un compte (**énumération de comptes**).

## Pièges rencontrés

- **`where: { email: undefined }`** : TypeORM ignore la condition et renvoie la première ligne. On valide donc les entrées avant la requête.
- **Secret manquant** : `JWT_SECRET` est lu au chargement du fichier, et l'application refuse de démarrer s'il est absent. Mieux vaut échouer au démarrage qu'à la première connexion.
- **Typage de `expiresIn`** : le type attendu par `jsonwebtoken` est plus précis que `string`, d'où l'utilisation de `SignOptions['expiresIn']`.

## Améliorations à faire

- Mettre l'email en **minuscules et sans espaces** avant la recherche et l'enregistrement, sinon `Test@wow.fr` et `test@wow.fr` sont deux comptes.
- Gérer l'erreur Postgres **`23505`** (violation d'unicité) pour renvoyer un 409 quand deux inscriptions identiques arrivent en même temps.
- Centraliser la lecture et la vérification des variables d'environnement dans un `config.ts`.
