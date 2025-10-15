import { Injectable } from '@nestjs/common';
import { CreatePacienteDto } from './dto/create-patient.dto';
import { UpdatePacienteDto } from './dto/update-patient.dto';

@Injectable()
export class PacienteService {
  create(createPacienteDto: CreatePacienteDto) {
    return 'This action adds a new patient';
  }

  findAll() {
    return `This action returns all patient`;
  }

  findOne(id: number) {
    return `This action returns a #${id} patient`;
  }

  update(id: number, updatePacienteDto: UpdatePacienteDto) {
    return `This action updates a #${id} patient`;
  }

  remove(id: number) {
    return `This action removes a #${id} patient`;
  }
}
