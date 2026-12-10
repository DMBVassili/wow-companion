import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique,
} from 'typeorm';
import { RuleSet } from './rule-set.entity';

@Entity('servers')
@Unique(['region', 'ruleSet'])
export class Server {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar' })
  region!: string;

  @Column({ type: 'varchar' })
  displayName!: string;

  @ManyToOne(() => RuleSet, { onDelete: 'RESTRICT' })
  ruleSet!: RuleSet;
}
