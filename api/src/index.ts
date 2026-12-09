import 'reflect-metadata';
import { AppDataSource } from './data-source';
import { app } from './app';

const PORT = Number(process.env.PORT) || 3000;

async function connexion() {
  try {
    await AppDataSource.initialize();
    console.log('Connexion à la base de données réussie !');

    app.listen(PORT, () => {
      console.log(`Serveur démarré sur le port ${PORT}`);
    });
  } catch (error) {
    console.error('Erreur de connexion :', error);
    process.exit(1);
  }
}

connexion();
