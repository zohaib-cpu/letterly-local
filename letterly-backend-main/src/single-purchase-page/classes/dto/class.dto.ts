import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { SppClassTypeDto } from './class-type.dto';

export class SspClassDto {
  @ApiProperty({
    description: 'The unique identifier of the class',
    example: 1,
  })
  @Transform(({ value }) => Number(value))
  @Expose()
  id: number;

  @ApiProperty({
    description: 'The name of the class',
    example: 'Web Development Bootcamp',
  })
  @Expose()
  className: string;

  @ApiProperty({
    description: 'The description of the class',
    example: 'This is a description of the class',
  })
  @Expose()
  description: string;

  @ApiProperty({
    description: 'The type of the class',
    type: SppClassTypeDto,
  })
  @Expose()
  @Type(() => SppClassTypeDto)
  classType: SppClassTypeDto;

  @ApiProperty({
    description: 'The start date of the class',
    example: '2023-01-01T00:00:00.000Z',
  })
  @Expose()
  startAt: Date;

  @ApiProperty({
    description: 'The end date of the class',
    example: '2023-01-01T00:00:00.000Z',
  })
  @Expose()
  endAt: Date;

  @ApiProperty({
    description: 'The duration of the class (weeks)',
    example: 10,
  })
  @Expose()
  duration: number;
}
