import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { RUBRIC_NAME_OBJECT_TYPE } from '../../constants/rubric-name-object-type.constant';

export class RubricNameOwnerDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  id: number;

  @Expose()
  @ApiProperty()
  name: string;

  @Expose()
  @ApiProperty({ enum: RUBRIC_NAME_OBJECT_TYPE })
  type: RUBRIC_NAME_OBJECT_TYPE;
}
