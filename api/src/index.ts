import 'reflect-metadata';
import { AppDataSource } from './data-source';

async function connexion() {
    try {
        await AppDataSource.initialize()
        console.log('Connexion à la db réussie')
    } catch (error) {
        console.error('Erreur de connexion :', error)
        process.exit(1)
    }
}

connexion()