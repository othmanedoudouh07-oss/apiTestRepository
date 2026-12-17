import { CreateUserDto } from '../models/user.interface';
import { UserDocument, UserModel } from '../models/user.model';
import { HttpError } from '../utils/http-error';
 
/**
 * Logique métier des utilisateurs : seule couche qui parle à la base
 */
export class UserService {
  public async findAll(): Promise<UserDocument[]> {
    return UserModel.find().sort({ createdAt: -1 }).exec();
  }
 
  public async findById(id: string): Promise<UserDocument> {
    const user = await UserModel.findById(id).exec();
    if (!user) {
      throw new HttpError(404, `Utilisateur ${id} introuvable`);
    }
    return user;
  }
 
  public async create(data: CreateUserDto): Promise<UserDocument> {
    return UserModel.create(data);
  }
}
