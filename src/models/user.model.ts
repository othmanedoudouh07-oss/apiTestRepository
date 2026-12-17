import { HydratedDocument, model, Schema } from 'mongoose';
import { IUser } from './user.interface';
 
/**
 * Un utilisateur tel que Mongoose le renvoie (avec _id, save()...)
 */
export type UserDocument = HydratedDocument<IUser>;
 
/**
 * Schéma : règles vérifiées à l'exécution, avant l'écriture en base
 */
const userSchema = new Schema<IUser>(
  {
    nom: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true,
      minlength: [2, 'Le nom doit contenir au moins 2 caractères'],
      maxlength: [50, 'Le nom ne peut pas dépasser 50 caractères'],
    },
    prenom: {
      type: String,
      required: [true, 'Le prénom est obligatoire'],
      trim: true,
      minlength: [2, 'Le prénom doit contenir au moins 2 caractères'],
      maxlength: [50, 'Le prénom ne peut pas dépasser 50 caractères'],
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email invalide'],
    },
  },
  {
    timestamps: true, // ajoute createdAt et updatedAt automatiquement
    versionKey: false, // supprime le champ technique __v
  },
);
export const UserModel = model<IUser>('User', userSchema);
