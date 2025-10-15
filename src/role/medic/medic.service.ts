import { Injectable } from '@nestjs/common';
import { CreateMedicoDto } from './dto/create-medic.dto';
import { UpdateMedicoDto } from './dto/update-medic.dto';

@Injectable()
export class MedicoService {
  create(createMedicoDto: CreateMedicoDto) {
    return 'This action adds a new medic';
  }

  findAll() {
    return `This action returns all medic`;
  }

  findOne(id: number) {
    return `This action returns a #${id} medic`;
  }

  update(id: number, updateMedicoDto: UpdateMedicoDto) {
    return `This action updates a #${id} medic`;
  }

  remove(id: number) {
    return `This action removes a #${id} medic`;
  }
}
