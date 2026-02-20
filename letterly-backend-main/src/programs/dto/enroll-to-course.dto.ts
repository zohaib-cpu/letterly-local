import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional } from 'class-validator';

export class EnrollToCourseDto {
  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  @Expose()
  studentId: number;

  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  @Expose()
  courseId: number;

  @ApiProperty({
    type: 'number',
    isArray: true,
  })
  @IsInt({ each: true })
  @IsOptional()
  @Expose()
  @Type(() => Number)
  classIds?: number[];
}
