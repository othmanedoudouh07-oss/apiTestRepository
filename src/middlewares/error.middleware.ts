import { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { HttpError } from '../utils/http-error';
 
/**
 * Route inconnue : réponse 404
 */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    message: `Route introuvable : ${req.method} ${req.originalUrl}`,
  });
}
 
/**
 * Middleware d'erreur : Express le reconnaît à ses 4 paramètres.
 * Toutes les erreurs de l'application arrivent ici.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // 1. Nos propres erreurs (ex : utilisateur introuvable)
  if (err instanceof HttpError) {
    res.status(err.status).json({ success: false, message: err.message });
    return;
  }
 
  // 2. Corps de requête qui n'est pas du JSON valide
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({
      success: false,
      message: "Le corps de la requête n'est pas un JSON valide",
    });
    return;
  }
 
  // 3. Données refusées par le schéma Mongoose
  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => e.message);
    res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors,
    });
    return;
  }
 
  // 4. Identifiant mal formé (ex : /api/users/abc)
  if (err instanceof mongoose.Error.CastError) {
    res.status(400).json({
      success: false,
      message: `Identifiant invalide : ${err.value}`,
    });
    return;
  }
 
  // 5. Valeur déjà présente sur un champ unique (ex : email)
  if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
    const fields = Object.keys(err.keyValue ?? {}).join(', ');
    res.status(409).json({
      success: false,
      message: `Déjà utilisé : ${fields}`,
    });
    return;
  }
 
  // 6. Erreur imprévue : affichée dans la console, sans détail au client
  console.error(err);
  res.status(500).json({
    success: false,
    message: 'Erreur interne du serveur',
  });
}
