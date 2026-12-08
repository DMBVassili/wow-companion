import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Guild } from './guild.entity';

export const GUILD_ROLES = ['master', 'officer', 'member'] as const;
export type GuildRole = (typeof GUILD_ROLES)[number];

@Entity('guild_members')
@Unique(['user', 'guild'])
export class GuildMember {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user!: User;

  @ManyToOne(() => Guild, { onDelete: 'CASCADE' })
  guild!: Guild;

  // POURQUOI: Le rôle dépend de l'appartenance d'un utilisateur à une guilde précise.
  // Un même utilisateur peut être "master" de sa propre guilde tout en étant simple "member" dans une autre.
  @Column({
    type: 'enum',
    enum: GUILD_ROLES,
    default: 'member',
  })
  role!: GuildRole;
}
