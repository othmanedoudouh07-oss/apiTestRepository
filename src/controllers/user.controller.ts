import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
 
/**
 * Reçoit la requête HTTP, appelle le service, renvoie la réponse
 */
export class UserController {
  private readonly userService: UserService;
 
  // Le service est fourni de l'extérieur (injection de dépendance)
  constructor(userService: UserService) {
    this.userService = userService;
  }
 
  /** GET /api/users */
  public findAll = async (_req: Request, res: Response): Promise<void> => {
    const users = await this.userService.findAll();
    res.status(200).json({ success: true, count: users.length, data: users });
  };
 
  /** GET /api/users/:id */
  public findById = async (
    req: Request<{ id: string }>,
    res: Response,
  ): Promise<void> => {
    const user = await this.userService.findById(req.params.id);
    res.status(200).json({ success: true, data: user });
  };
 
  /** POST /api/users */
  public create = async (req: Request, res: Response): Promise<void> => {
    // On ne garde que les champs autorisés
    const { nom, prenom, email } = req.body ?? {};
    const user = await this.userService.create({ nom, prenom, email });
    res.status(201).json({ success: true, data: user });
  };
}
