import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsEnum, IsInt } from 'class-validator';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { USER_TYPE } from '../../constants/user-type.constant';

@Expose()
export class SearchUserQuestionDto extends PageOptionsDto {
  @ApiProperty()
  @IsInt()
  @IsEnum(USER_TYPE)
  readonly userType: number;
}
