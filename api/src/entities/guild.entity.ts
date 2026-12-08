import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('guilds')
export class Guild {
    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column({ type: 'varchar', unique: true })
    name!: string

    @CreateDateColumn()
    createdAt!: Date
}