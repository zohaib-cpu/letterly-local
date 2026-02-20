import { ApiProperty } from '@nestjs/swagger';
import { GroupNumber } from '../entities/group-number.entity';
import { UserEmailDto } from './user-email.dto';
import { Expose, Type } from 'class-transformer';
import { IsDateString } from 'class-validator';
import { UserPhoneDto } from './user-phone.dto';
import { UserTypeDto } from './user-type.dto';

export class BasicUserDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  cognitoId: string;

  @ApiProperty()
  @Expose()
  cognitoUsername: string;

  @ApiProperty({ type: () => UserTypeDto })
  @Type(() => UserTypeDto)
  @Expose()
  userType: UserTypeDto;

  @ApiProperty()
  @Expose()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  middleName?: string;

  @ApiProperty()
  @Expose()
  lastName: string;

  @ApiProperty()
  @Expose()
  suffix: string;

  @ApiProperty()
  @Expose()
  fullUserName: string;

  @ApiProperty({ type: () => UserEmailDto })
  @Type(() => UserEmailDto)
  @Expose()
  userEmail: UserEmailDto;

  @ApiProperty({ default: null, nullable: true })
  @Expose()
  emailPendingVerification: boolean | null;

  @ApiProperty({ type: () => UserPhoneDto })
  @Type(() => UserPhoneDto)
  @Expose()
  userPhone: UserPhoneDto;

  @ApiProperty({ default: null, nullable: true })
  @Expose()
  phonePendingVerification: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  @IsDateString({ strict: true })
  dateOfBirth?: Date;

  @ApiProperty({ required: false, nullable: true })
  age?: number;

  @ApiProperty({ type: () => GroupNumber })
  @Type(() => GroupNumber)
  @Expose()
  groupNumber: GroupNumber;

  @ApiProperty({ required: false, nullable: true, default: false })
  @Expose()
  isSSO?: boolean;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  googleUserId?: string;

  @ApiProperty()
  @Expose()
  active: boolean;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
