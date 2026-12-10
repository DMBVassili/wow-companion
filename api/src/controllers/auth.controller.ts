import type { Request, Response } from 'express';
import { register, login } from '../services/auth.service';

export async function registerHandler(req: Request, res: Response) {
  // POURQUOI: Dans Express 5, si le client envoie une requête sans corps JSON (ou sans en-tête Content-Type), req.body vaut undefined au lieu de {}.
  // Utiliser `req.body ?? {}` évite une TypeError (erreur 500) lors de la déstructuration et laisse le service renvoyer une erreur 400 propre.
  const { email, pseudo, password } = req.body ?? {};
  const user = await register({ email, pseudo, password });

  res.status(201).json(user);
}

export async function loginHandler(req: Request, res: Response) {
  // POURQUOI: Même protection que sur l'inscription pour éviter un crash (500) si req.body est undefined.
  const { email, password } = req.body ?? {};
  const result = await login(email, password);

  res.status(200).json(result);
}
