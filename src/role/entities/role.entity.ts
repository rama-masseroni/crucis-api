import { User } from 'src/user/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity({ name: 'role' })
export class Role {
    @PrimaryGeneratedColumn({ name: 'id_rol' })
    id_rol: number;

    @Column({ name: 'descripcion', type: 'varchar', length: 100, nullable: false })
    descripcion: string;
}
