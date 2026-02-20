import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserEmailDto } from './user-email.dto';
import { Exclude } from 'class-transformer';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { UserPhoneDto } from './user-phone.dto';
import { UserTypeDto } from './user-type.dto';

export class GetCoachDto {
  @ApiProperty({ type: 'number' })
  id: number;

  @Exclude()
  @ApiHideProperty()
  organization: OrganizationDto;

  @ApiProperty({ type: () => UserTypeDto })
  userType: UserTypeDto;

  @ApiProperty()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  middleName?: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  suffix: string;

  @ApiProperty()
  fullUserName: string;

  @ApiProperty({ type: () => UserEmailDto })
  userEmail: UserEmailDto;

  @ApiProperty({ type: () => UserPhoneDto })
  userPhone: UserPhoneDto;

  @ApiProperty({ required: false, nullable: true })
  bioDescription?: string;

  @ApiProperty({ type: () => DocumentDto, required: false, nullable: true })
  bioPicture?: DocumentDto;

  @ApiProperty({ required: false, nullable: true })
  tutoringClassAssigned?: boolean;
}
