import { Module } from '@nestjs/common';
import { PacienteService } from './patient.service';
import { PacienteController } from './patient.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Patient])],
  controllers: [PacienteController],
  providers: [PacienteService],
})
export class PacienteModule { }
