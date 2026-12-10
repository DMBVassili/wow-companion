# Middlewares

## À quoi ça sert

Un middleware est une fonction qui s'exécute **entre la réception de la requête et l'envoi de la réponse**. Elle reçoit `(req, res, next)` et peut :

- répondre elle-même (et arrêter la chaîne) ;
- modifier `req` ou `res`, puis appeler `next()` pour passer au suivant.

## Pourquoi on fait ça

- Une vérification **commune à plusieurs routes** (être connecté, avoir un rôle, gérer les erreurs) s'écrit **une seule fois** au lieu d'être recopiée dans chaque contrôleur.
- Les contrôleurs et services restent concentrés sur leur travail.

## L'ordre compte

Express exécute les middlewares et les routes **dans l'ordre où ils sont déclarés** avec `app.use()`. Dans `app.ts` :

```
express.json()   → transforme le corps de la requête en objet
cors()           → autorise le front à appeler l'API
routes           → /auth, ...
errorHandler     → TOUJOURS en dernier
```

Le middleware d'erreur est placé tout en bas pour intercepter les erreurs lancées par tout ce qui est au-dessus.

## `error-handler.ts`

Un middleware d'erreur se reconnaît à ses **quatre paramètres** `(err, req, res, next)`. Express se base sur leur nombre : c'est pourquoi `_next` est déclaré même s'il n'est jamais utilisé.

| Cas | Réponse |
|---|---|
| L'erreur est une `HttpError` | son `status` et `{ message }` |
| Toute autre erreur | affichée dans la console, réponse **500** avec un message générique |

Pourquoi un message générique pour les erreurs inconnues : le détail d'une erreur interne (message SQL, pile d'appels, chemins de fichiers) aiderait un attaquant à repérer des failles. On le garde dans les logs du serveur, pas dans la réponse.

## Middlewares prévus

| Middleware | Rôle |
|---|---|
| `requireAuth` | Lit l'en-tête `Authorization: Bearer <token>`, vérifie le JWT, met l'identifiant de l'utilisateur à disposition des handlers (`res.locals`). Sinon, **401**. |
| `requireGuildRole` | Vérifie le rôle de l'utilisateur dans la guilde concernée (le maître a plus de droits que l'officier, qui en a plus que le membre). Sinon, **403**. |

Ils se branchent sur les routes à protéger, dans `routes/`, avant le contrôleur.

## Différence 401 / 403

- **401** : on ne sait pas qui tu es (pas de token, token invalide ou expiré).
- **403** : on sait qui tu es, mais tu n'as pas le droit.
