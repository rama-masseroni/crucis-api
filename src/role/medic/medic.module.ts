import { Module } from '@nestjs/common';
import { MedicoService } from './medic.service';
import { MedicoController } from './medic.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Medic } from './entities/medic.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Medic])],
  controllers: [MedicoController],
  providers: [MedicoService],
})
export class MedicoModule { }
