import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('factions')
export class Faction {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', unique: true })
  name!: string;
}
