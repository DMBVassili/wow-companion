import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('races')
export class Race {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', unique: true })
  name!: string;
}
