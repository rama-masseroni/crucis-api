import { User } from 'src/user/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, OneToOne, JoinColumn, Column } from 'typeorm';

@Entity({ name: 'patient' })
export class Patient {
    @PrimaryGeneratedColumn({ name: 'id_paciente' })
    id_paciente: number;

    @OneToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'id_usuario' })
    user: User;

    @Column({ name: 'height', type: 'decimal', precision: 5, scale: 2, nullable: true })
    height: number | null;

    // store weight in kilograms; decimal to allow fractional kg
    @Column({ name: 'weight', type: 'decimal', precision: 6, scale: 2, nullable: true })
    weight: number | null;

    // campos específicos de patient (si los necesitas aquí en lugar de User)
    @Column({ name: 'medical_history', type: 'text', nullable: true })
    medical_history?: string;
}
