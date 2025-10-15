import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicoDto } from './create-medic.dto';

export class UpdateMedicoDto extends PartialType(CreateMedicoDto) { }
