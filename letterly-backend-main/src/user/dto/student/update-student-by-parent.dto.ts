import { PartialType } from '@nestjs/swagger';
import { CreateStudentByParentDto } from './create-student-by-parent.dto';

export class UpdateStudentByParentDto extends PartialType(
  CreateStudentByParentDto,
) {}
