import type { Request, Response } from 'express';
import { register, login } from '../services/auth.service';

export async function registerHandler(req: Request, res: Response) {
  const { email, pseudo, password } = req.body;
  const user = await register({ email, pseudo, password });

  res.status(201).json(user);
}

export async function loginHandler(req: Request, res: Response) {
  const { email, password } = req.body;
  const result = await login(email, password);

  res.status(200).json(result);
}
//Pas besoin de try/catch ou de next car une erreur lancé dans un handler async est transmise
// automatiquement au middleware d'erreur