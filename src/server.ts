import { UserController } from './controllers/user.controller';
import { UserRoutes } from './routes/user.routes';
import { UserService } from './services/user.service';
import 'dotenv/config'; // charge le fichier .env AVANT tout le reste
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { Database } from './config/database';
import {
  errorHandler,
  notFoundHandler,
} from './middlewares/error.middleware';
 
/**
 * Configure et démarre l'application Express
 */
class App {
  public readonly app: Application;
  private readonly port: number;
  private readonly database: Database;
 
  constructor() {
    this.app = express();
    this.port = Number(process.env.PORT ?? 3000);
    this.database = Database.getInstance();
 
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }
 
  /** Middlewares exécutés AVANT les routes */
  private initializeMiddlewares(): void {
    this.app.use(cors()); // autorise les appels depuis un autre site
    this.app.use(express.json()); // lit le corps JSON → req.body
  }
 
  private initializeRoutes(): void {
    this.app.get('/', (_req: Request, res: Response) => {
      res.json({
        message: 'API REST Express + TypeScript + MongoDB',
        version: '1.0.0',
      });
    });
 
    this.app.get('/health', (_req: Request, res: Response) => {
      res.json({
        status: 'OK',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
      });
    });
     // Assemblage des couches : Service → Controller → Routes
    const userRoutes = new UserRoutes(new UserController(new UserService()));
    this.app.use('/api/users', userRoutes.router);

  }
 
  /** Middlewares exécutés APRÈS les routes : 404 puis erreurs */
  private initializeErrorHandling(): void {
    this.app.use(notFoundHandler);
    this.app.use(errorHandler);
  }
 
  /** Connecte la base de données PUIS démarre le serveur */
  public async start(): Promise<void> {
    await this.database.connect();
 
    this.app.listen(this.port, (error?: Error) => {
      if (error) {
        console.error(
          `Impossible d'utiliser le port ${this.port} :`,
          error.message,
        );
        process.exit(1);
      }
      console.log(`Serveur démarré : http://localhost:${this.port}`);
    });
  }
}
 
const application = new App();
application.start().catch((error: unknown) => {
  console.error('Impossible de démarrer le serveur :', error);
  process.exit(1);
});
 
// Arrêt propre : Ctrl+C (SIGINT) ou redémarrage par nodemon (SIGTERM)
const shutdown = async (): Promise<void> => {
  console.log('Arrêt du serveur...');
  await Database.getInstance().disconnect();
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
