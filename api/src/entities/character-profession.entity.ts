import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique,
} from 'typeorm';
import { Character } from './character.entity';
import { Profession } from './profession.entity';

@Entity('character_professions')
@Unique(['character', 'profession'])
export class CharacterProfession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'int', default: 1 })
  skillLevel!: number;

  @ManyToOne(() => Character, { onDelete: 'CASCADE' })
  character!: Character;

  @ManyToOne(() => Profession, { onDelete: 'RESTRICT' })
  profession!: Profession;
}
