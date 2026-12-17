import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
 
/**
 * Associe chaque verbe HTTP + URL à une méthode du contrôleur
 */
export class UserRoutes {
  public readonly router: Router = Router();
  private readonly controller: UserController;
 
  constructor(controller: UserController) {
    this.controller = controller;
    this.initializeRoutes();
  }
 
  private initializeRoutes(): void {
    this.router.get('/', this.controller.findAll);
    this.router.get('/:id', this.controller.findById);
    this.router.post('/', this.controller.create);
  }
}
