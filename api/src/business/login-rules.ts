export function validateLogin(email: unknown, password: unknown): string[] {
  const errors: string[] = [];

  if (typeof email !== 'string' || email.trim().length === 0) {
    errors.push("L'adresse email est requise.");
  }

  if (typeof password !== 'string' || password.trim().length === 0) {
    errors.push('Le mot de passe est requis.');
  }

  return errors;
}
