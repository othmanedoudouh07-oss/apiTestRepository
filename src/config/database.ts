import mongoose from 'mongoose';
 
/**
 * Gère la connexion à MongoDB.
 * Pattern Singleton : une seule instance pour toute l'application.
 */
export class Database {
  private static instance: Database;
  private isConnected = false;
 
  // Constructeur privé : impossible de faire "new Database()" ailleurs
  private constructor() {}
 
  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }
 
  public async connect(): Promise<void> {
    if (this.isConnected) return;
 
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('La variable MONGODB_URI est absente du fichier .env');
    }
 
    await mongoose.connect(uri);
    this.isConnected = true;
    console.log('Connexion à MongoDB réussie');
  }
 
  public async disconnect(): Promise<void> {
    if (!this.isConnected) return;
 
    await mongoose.disconnect();
    this.isConnected = false;
    console.log('Déconnexion de MongoDB');
  }
}
