import { describe, it, expect } from 'vitest';
import { validateRegistration } from './registration-rules.js';

describe('validateRegistration', () => {
  it("renvoie un tableau d'erreurs vide pour des données valides", () => {
    const errors = validateRegistration({
      email: 'joueur@exemple.fr',
      pseudo: 'Aragorn',
      password: 'MotDePasseSuperSecurise123',
    });

    expect(errors).toEqual([]);
  });

  it("renvoie une erreur si l’email est invalide", () => {
    const errors = validateRegistration({
      email: 'email-invalide-sans-arobase',
      pseudo: 'Aragorn',
      password: 'MotDePasseSuperSecurise123',
    });

    expect(errors.length).toBeGreaterThan(0);
  });

  it("renvoie une erreur si le pseudo fait moins de 3 caractères", () => {
    const errors = validateRegistration({
      email: 'joueur@exemple.fr',
      pseudo: 'Ar',
      password: 'MotDePasseSuperSecurise123',
    });

    expect(errors.length).toBeGreaterThan(0);
  });

  it("renvoie une erreur si le mot de passe fait moins de 8 caractères", () => {
    const errors = validateRegistration({
      email: 'joueur@exemple.fr',
      pseudo: 'Aragorn',
      password: '1234567',
    });

    expect(errors.length).toBeGreaterThan(0);
  });
});
