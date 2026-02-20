import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { USER_QUESTION_FIELD_TYPE } from '../../constants/user-question-field-type.constant';
import { EnumDto } from '../../../common/dto/enum.dto';

export class UserQuestionDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  question: string;

  @ApiProperty({
    enum: USER_QUESTION_FIELD_TYPE,
    enumName: 'USER_QUESTION_FIELD_TYPE',
    description: 'The type of field for the question',
    example: USER_QUESTION_FIELD_TYPE.TEXT,
  })
  @Expose()
  fieldType: USER_QUESTION_FIELD_TYPE;

  @ApiPropertyOptional({ type: [EnumDto] })
  @Expose()
  @Type(() => EnumDto)
  possibleAnswers?: EnumDto[];
}
