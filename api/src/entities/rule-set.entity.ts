import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('rule_sets')
export class RuleSet {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', unique: true })
  name!: string;
}
