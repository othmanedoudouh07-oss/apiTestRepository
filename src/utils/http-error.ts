/**
 * Erreur HTTP : un message + un code de statut (404, 409...).
 * Hérite de la classe Error native de JavaScript.
 */
export class HttpError extends Error {
  public readonly status: number;
 
  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}
