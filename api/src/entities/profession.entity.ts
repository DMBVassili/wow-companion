import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export const PROFESSION_TYPES = ['primary', 'secondary'] as const;
export type ProfessionType = (typeof PROFESSION_TYPES)[number];

@Entity('professions')
export class Profession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', unique: true })
  name!: string;

  @Column({ type: 'enum', enum: PROFESSION_TYPES })
  type!: ProfessionType;
}
