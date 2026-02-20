import { PartialType } from '@nestjs/swagger';
import { CreateRubricNameDto } from './create-rubric-name.dto';

export class UpdateRubricNameDto extends PartialType(CreateRubricNameDto) {}
