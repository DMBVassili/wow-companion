# Contrôleurs

## À quoi ça sert

Un contrôleur fait le **pont entre HTTP et les services** : il lit la requête (`req.body`, paramètres, en-têtes), appelle le bon service, puis écrit la réponse (code HTTP + JSON).

## Pourquoi on fait ça

- Le **protocole HTTP** (codes, JSON, en-têtes) reste cantonné à une couche. Les services n'en savent rien.
- Les contrôleurs sont **courts et prévisibles** : on les relit en dix secondes.
- Si on change de façon d'exposer l'API, la logique ne bouge pas.

## `auth.controller.ts`

| Handler | Lit | Appelle | Répond |
|---|---|---|---|
| `registerHandler` | `email`, `pseudo`, `password` dans `req.body` | `register` | **201** + l'utilisateur créé |
| `loginHandler` | `email`, `password` dans `req.body` | `login` | **200** + `{ token, user }` |

## Ce qu'un contrôleur fait, et ne fait pas

| Il fait | Il ne fait pas |
|---|---|
| Lire `req`, appeler un service, choisir le code de réponse | Appliquer des règles métier |
| Passer les données au service | Parler à la base directement |
| Laisser les erreurs remonter | Écrire un `try/catch` dans chaque handler |

## Les codes HTTP du projet

| Code | Sens | Exemple |
|---|---|---|
| 200 | OK | connexion réussie |
| 201 | Créé | inscription réussie |
| 400 | Requête invalide | mot de passe trop court, corps vide |
| 401 | Non authentifié | identifiants invalides, token absent ou expiré |
| 403 | Interdit | connecté, mais pas le bon rôle de guilde |
| 409 | Conflit | email déjà utilisé |
| 500 | Erreur serveur | bug inattendu, message générique côté client |

## Express 5 : deux points importants

- **Erreurs asynchrones** : une erreur lancée dans un handler `async` est transmise automatiquement au middleware d'erreur. Pas besoin de `next(error)` ni de `try/catch`.
- **`req.body` peut être `undefined`** : si le client n'envoie pas de corps JSON, Express 5 ne crée plus un objet vide. Un `const { email } = req.body` plante alors en 500. On écrit `req.body ?? {}` et on laisse la validation renvoyer un 400 propre.
