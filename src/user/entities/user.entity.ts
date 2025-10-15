import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'user' })
export class User {
    @PrimaryGeneratedColumn({ name: 'id_usuario' })
    id_usuario: number;

    // If you have a Role entity, you can replace this numeric FK with a proper relation
    // e.g. @ManyToOne(() => Role, (role) => role.usuarios) role: Role;
    @Column({ name: 'id_rol', type: 'int', nullable: false })
    id_rol: number;

    @Column({ name: 'names', type: 'varchar', length: 100, nullable: false })
    names: string;

    @Column({ name: 'surnames', type: 'varchar', length: 100, nullable: false })
    surnames: string;

    @Column({ name: 'dni_number', type: 'varchar', length: 20, unique: true, nullable: false })
    dni_number: string;

    @Column({ name: 'birth_date', type: 'date' })
    birth_date: Date;
}