// COURS: Un composant métier contient les règles propres au domaine de l'application (ici, les critères d'inscription).
// Il est séparé d'Express et de la base de données pour rester une fonction pure : facile à lire, réutilisable partout et testable instantanément sans démarrer de serveur HTTP.

export interface RegistrationInput {
  email?: unknown;
  pseudo?: unknown;
  password?: unknown;
}

export function validateRegistration(input: RegistrationInput): string[] {
  const errors: string[] = [];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (typeof input?.email !== 'string' || !emailRegex.test(input.email)) {
    errors.push("L'adresse email est invalide.");
  }

  if (typeof input?.pseudo !== 'string' || input.pseudo.trim().length < 3) {
    errors.push('Le pseudo doit contenir au moins 3 caractères.');
  }

  if (typeof input?.password !== 'string' || input.password.length < 8) {
    errors.push('Le mot de passe doit contenir au moins 8 caractères.');
  }

  return errors;
}
