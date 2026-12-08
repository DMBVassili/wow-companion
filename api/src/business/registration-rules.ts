// COURS: Un composant métier contient les règles propres au domaine de l'application (ici, les critères d'inscription).
// Il est séparé d'Express et de la base de données pour rester une fonction pure : facile à lire, réutilisable partout et testable instantanément sans démarrer de serveur HTTP.

export interface RegistrationInput {
  email: string;
  pseudo: string;
  password: string;
}

export function validateRegistration(input: RegistrationInput): string[] {
  const errors: string[] = [];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email)) {
    errors.push("L'adresse email est invalide.");
  }

  if (input.pseudo.trim().length < 3) {
    errors.push('Le pseudo doit contenir au moins 3 caractères.');
  }

  if (input.password.length < 8) {
    errors.push('Le mot de passe doit contenir au moins 8 caractères.');
  }

  return errors;
}
