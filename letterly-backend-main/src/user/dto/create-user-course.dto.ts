import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

@Expose()
export class CreateUserCourseDto {
  @ApiProperty({ type: 'number' })
  @IsInt()
  courseId: number;

  @ApiProperty({
    type: 'number',
    isArray: true,
  })
  @IsInt({ each: true })
  @Type(() => Number)
  @IsOptional()
  classIds?: number[];
}
