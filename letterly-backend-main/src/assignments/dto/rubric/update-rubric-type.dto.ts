import { PartialType } from '@nestjs/swagger';
import { CreateRubricTypeDto } from './create-rubric-type.dto';

export class UpdateRubricTypeDto extends PartialType(CreateRubricTypeDto) {}
