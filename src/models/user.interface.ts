/**
 * Forme d'un utilisateur (vérifiée par TypeScript à la compilation)
 */
export interface IUser {
  nom: string;
  prenom: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}
 
/**
 * Données attendues pour créer un utilisateur : 3 champs de IUser
 */
export type CreateUserDto = Pick<IUser, 'nom' | 'prenom' | 'email'>;
