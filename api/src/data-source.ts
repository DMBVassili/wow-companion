import 'reflect-metadata';
import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Guild } from './entities/guild.entity';
import { GuildMember } from './entities/guild-member.entity';
import { User } from './entities/user.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT!),
  username: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_NAME!,
  // POURQUOI: synchronize doit rester à false en production (et dès qu'on utilise des migrations)
  // car TypeORM modifierait automatiquement le schéma de la base au démarrage, au risque d'écraser ou supprimer des données.
  synchronize: false,
  entities: [Guild, GuildMember, User],
  migrations: ['src/migrations/*.{ts,js}'], //COURS
});
