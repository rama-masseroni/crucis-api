import { Module } from '@nestjs/common';
import { RolService } from './role.service';
import { RolController } from './role.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { PacienteModule } from './patient/patient.module';
import { MedicoModule } from './medic/medic.module';

@Module({
  controllers: [RolController],
  providers: [RolService],
  imports: [TypeOrmModule.forFeature([Role]), PacienteModule, MedicoModule],
})
export class RolModule { }
