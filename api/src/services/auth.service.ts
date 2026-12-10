import bcrypt from 'bcrypt';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { AppDataSource } from '../data-source';
import { User } from '../entities/user.entity';
import { HttpError } from '../error';
import {
  validateRegistration,
  type RegistrationInput,
} from '../business/registration-rules';
import { validateLogin } from '../business/login-rules';

// POURQUOI: Le secret JWT ne doit jamais être écrit en dur dans le code source car le code est versionné (Git) et partagé.
// Si le dépôt fuite ou est accessible à des tiers, n'importe qui pourrait forger de faux tokens valides et usurper l'identité de n'importe quel utilisateur.
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('La variable JWT_SECRET est manquante dans le .env');
}

// On utilise SignOptions['expiresIn'] pour typer précisément la durée (ex: '1h') et éviter l'erreur de typage avec un simple string.
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ?? '1h') as NonNullable<
  SignOptions['expiresIn']
>;

export async function register(input: RegistrationInput) {
  const errors = validateRegistration(input);
  if (errors.length > 0) {
    throw new HttpError(400, errors.join(' '));
  }

  const email = input.email as string;
  const pseudo = input.pseudo as string;
  const password = input.password as string;

  const userRepository = AppDataSource.getRepository(User);

  const existingUser = await userRepository.findOneBy({ email });
  if (existingUser) {
    throw new HttpError(409, 'Cet email est déjà utilisé.');
  }

  // COURS: Le "sel" (salt) est une chaîne aléatoire ajoutée au mot de passe avant le hachage pour garantir que deux mots de passe identiques produisent des empreintes différentes (contre les attaques par tables arc-en-ciel).
  // Le "coût" (cost factor, ici 10, soit 2^10 itérations) détermine la lenteur volontaire du calcul pour freiner les attaques par force brute.
  const passwordHash = await bcrypt.hash(password, 10);

  const user = userRepository.create({
    email,
    pseudo,
    passwordHash,
  });

  const savedUser = await userRepository.save(user);

  return {
    id: savedUser.id,
    email: savedUser.email,
    pseudo: savedUser.pseudo,
  };
}

export async function login(email: unknown, password: unknown) {
  const errors = validateLogin(email, password);
  if (errors.length > 0) {
    throw new HttpError(400, errors.join(' '));
  }

  const validEmail = email as string;
  const validPassword = password as string;

  const userRepository = AppDataSource.getRepository(User);

  // On utilise l'option select pour inclure explicitement passwordHash (masqué par défaut avec select: false)
  const user = await userRepository.findOne({
    where: { email: validEmail },
    select: {
      id: true,
      email: true,
      pseudo: true,
      passwordHash: true,
    },
  });

  // POURQUOI: On renvoie exactement le même message d'erreur si l'email est inconnu ou si le mot de passe est faux
  // afin d'éviter l'énumération de comptes (empêcher un attaquant de deviner quelles adresses email sont inscrites sur le site).
  if (!user) {
    throw new HttpError(401, 'Identifiants invalides.');
  }

  const isPasswordValid = await bcrypt.compare(validPassword, user.passwordHash);
  if (!isPasswordValid) {
    throw new HttpError(401, 'Identifiants invalides.');
  }

  const token = jwt.sign({ sub: user.id }, JWT_SECRET!, {
    expiresIn: JWT_EXPIRES_IN,
  });

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      pseudo: user.pseudo,
    },
  };
}
