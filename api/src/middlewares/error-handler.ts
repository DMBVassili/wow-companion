import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../error';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof HttpError) {
    res.status(err.status).json({ message: err.message });
    return;
  }

  console.error(err);

  // POURQUOI: On ne renvoie jamais le détail d'une erreur interne (message SQL, pile d'appels, chemins de fichiers) au client
  // afin d'éviter toute fuite d'informations techniques qu'un attaquant pourrait exploiter pour repérer des failles.
  res.status(500).json({ message: 'Erreur interne du serveur.' });
}
