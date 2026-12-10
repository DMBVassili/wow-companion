import { describe, it, expect } from 'vitest';
import { validateLogin } from './login-rules';

describe('validateLogin', () => {
  it("renvoie un tableau d'erreurs vide pour des données valides", () => {
    const errors = validateLogin('joueur@exemple.fr', 'MotDePasseSuperSecurise123');

    expect(errors).toEqual([]);
  });

  it('renvoie une erreur si l’email est manquant', () => {
    const errors = validateLogin(undefined, 'MotDePasseSuperSecurise123');

    expect(errors.length).toBeGreaterThan(0);
  });

  it('renvoie une erreur si le mot de passe est manquant', () => {
    const errors = validateLogin('joueur@exemple.fr', undefined);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('renvoie des erreurs si les valeurs ne sont pas des chaînes', () => {
    const errors = validateLogin(42, null);

    expect(errors.length).toBeGreaterThan(0);
  });
});
