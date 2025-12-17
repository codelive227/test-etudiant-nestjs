import strict from "assert/strict";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity('etudiant')
export class Etudiant {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 255 } )
    nom: string;

    @Column({ length: 255})
    prenom: string;

    @Column()
    age: number

    @Column({length: 255})
    filiere: string
}
