import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber } from 'class-validator';
import { USER_LINK_TYPE_PARENT_GUARDIAN_STUDENT } from '../constants/user-link-type.constant';

export class AdminCreateUserRelationshipDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  parentId: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  studentId: number;

  @ApiProperty({
    enum: USER_LINK_TYPE_PARENT_GUARDIAN_STUDENT,
  })
  @IsNotEmpty()
  @IsEnum(USER_LINK_TYPE_PARENT_GUARDIAN_STUDENT)
  userLinkType: number;
}
