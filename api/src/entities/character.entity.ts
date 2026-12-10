import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Faction } from './faction.entity';
import { Race } from './race.entity';
import { Class } from './class.entity';
import { Server } from './server.entity';

@Entity('characters')
@Unique(['user', 'name', 'server'])
export class Character {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar' })
  name!: string;

  @Column({ type: 'int', default: 1 })
  level!: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user!: User;

  @ManyToOne(() => Faction, { onDelete: 'RESTRICT' })
  faction!: Faction;

  @ManyToOne(() => Race, { onDelete: 'RESTRICT' })
  race!: Race;

  @ManyToOne(() => Class, { onDelete: 'RESTRICT' })
  wowClass!: Class;

  @ManyToOne(() => Server, { onDelete: 'RESTRICT' })
  server!: Server;
}
