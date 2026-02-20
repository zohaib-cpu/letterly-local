import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ClassDto } from '../../classes/dto/class/classes.dto';

export class ClassCourseDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => Number)
  public id: number;

  @ApiProperty()
  @Expose()
  @Type(() => ClassDto)
  class: ClassDto;
}
