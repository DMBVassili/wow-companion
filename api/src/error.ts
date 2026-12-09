export class HttpError extends Error {
  public readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'HttpError';

    // Permet de conserver la chaîne de prototypes correcte en TypeScript (pour que `err instanceof HttpError` fonctionne toujours)
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}
