import { User } from 'src/user/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, OneToOne, JoinColumn, Column } from 'typeorm';

@Entity({ name: 'medic' })
export class Medic {
    @PrimaryGeneratedColumn({ name: 'id_medico' })
    id_medico: number;

    @OneToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'id_usuario' })
    user: User;

    @Column({ name: 'specialty', type: 'varchar', length: 100, nullable: true })
    specialty?: string;
}
