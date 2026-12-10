# Composants métiers

## À quoi ça sert

Ce dossier contient les **règles de gestion** de l'application sous forme de **fonctions pures** : elles reçoivent des données, renvoient un résultat, et ne touchent ni à la base, ni à Express, ni au réseau.

## Pourquoi on fait ça

- **Testable en quelques millisecondes** avec Vitest : pas de base de données, pas de serveur à lancer.
- **Lisible** : toutes les règles du projet sont au même endroit. Quelqu'un qui relit le code voit tout de suite ce que l'application autorise ou refuse.
- **Réutilisable** : un service les appelle aujourd'hui, un autre module ou le front pourront le faire demain.
- **Séparé du reste** : « ce qui est permis » ne dépend pas de la façon dont on stocke ou transporte les données.

## Règles existantes

| Fichier | Fonction | Rôle |
|---|---|---|
| `registration-rules.ts` | `validateRegistration` | Reçoit `{ email, pseudo, password }`, renvoie un tableau de messages d'erreur (**vide si tout est valide**) |

Règles actuelles : email au format valide, pseudo d'au moins 3 caractères, mot de passe d'au moins 8 caractères.

**À ajouter** : `login-rules.ts` avec `validateLogin` (email et mot de passe doivent être des chaînes non vides).

**Prévues** : nombre maximum de métiers principaux par personnage, cohérence race / classe / faction, un seul maître par guilde.

## Les tests avec Vitest

Un fichier `nom.test.ts` à côté de chaque fichier de règles.

```bash
npx vitest run     # lance les tests une fois
npm test           # mode surveillance : relance à chaque modification
```

À lancer dans le conteneur Node. Pas besoin du réseau : ces tests n'utilisent pas la base.

### Le cycle TDD : rouge, vert, refactor

1. **Rouge** : on écrit d'abord le test. Il échoue, c'est normal, la fonction n'existe pas encore.
2. **Vert** : on écrit le code minimum pour que le test passe.
3. **Refactor** : on nettoie en gardant les tests verts.

Pourquoi commencer par le test : il force à décider du comportement **avant** de coder, et prouve que le test peut échouer (un test qui ne peut jamais échouer ne vaut rien).

### Quoi tester

- le cas valide ;
- **chaque règle violée**, une par une ;
- les **entrées bizarres** : objet vide, `undefined`, valeurs qui ne sont pas des chaînes.

Pourquoi les entrées bizarres : tout ce qui vient du client est non fiable. Sans cette précaution, un login sans email pourrait faire planter le serveur, voire, avec TypeORM qui ignore une condition `undefined`, renvoyer le premier utilisateur de la table.

## Règle de conception

Une fonction de ce dossier **n'importe jamais** TypeORM, Express ni `process.env`. Si elle en a besoin, c'est que ce n'est pas une règle métier : sa place est dans un service.
