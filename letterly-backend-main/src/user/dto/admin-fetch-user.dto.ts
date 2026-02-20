import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  ValidateIf,
} from 'class-validator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { Exists } from '../../common/validators/exists.validator';
import { Organization } from '../../organizations/entities/organization.entity';
import { UserRoleType } from '../entities/user-role-type.entity';
import { UserType } from '../entities/user-type.entity';

export class AdminFetchUserDto extends PageFetchWithSearchDto {
  // email verified
  @IsBoolean()
  @ApiPropertyOptional({
    description: 'Whether to include email verified users',
    default: null,
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return undefined;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      const v = value.toLowerCase();
      if (v === 'true') return true;
      if (v === 'false') return false;
    }
    return undefined;
  })
  emailVerified?: boolean;

  // phone verified
  @IsBoolean()
  @ApiPropertyOptional({
    description: 'Whether to include phone verified users',
    default: null,
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return undefined;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      const v = value.toLowerCase();
      if (v === 'true') return true;
      if (v === 'false') return false;
    }
    return undefined;
  })
  phoneVerified?: boolean;

  // user active
  @IsBoolean()
  @ApiPropertyOptional({
    description: 'Whether to include active users',
    default: null,
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return undefined;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      const v = value.toLowerCase();
      if (v === 'true') return true;
      if (v === 'false') return false;
    }
    return undefined;
  })
  active?: boolean;

  // organization
  @Exists(Organization)
  @ApiPropertyOptional({
    description: 'The organization to filter by',
  })
  @IsOptional()
  organizationId?: number;

  // first name
  @IsString()
  @ApiPropertyOptional({
    description: 'The first name to filter by',
  })
  @IsOptional()
  firstName?: string;

  // last name
  @IsString()
  @ApiPropertyOptional({
    description: 'The last name to filter by',
  })
  @IsOptional()
  lastName?: string;

  // email
  @IsString()
  @ApiPropertyOptional({
    description: 'The email to filter by',
  })
  @IsOptional()
  email?: string;

  // phone
  @IsString()
  @ApiPropertyOptional({
    description: 'The phone to filter by',
  })
  @IsOptional()
  phone?: string;

  // user type
  @IsNumber()
  @Exists(UserType)
  @ApiPropertyOptional({
    description: 'The user type to filter by',
  })
  @IsOptional()
  userTypeId?: number;

  // user role type
  @IsNumber()
  @ValidateIf((o) => o.userRoleTypeId !== 0)
  @Exists(UserRoleType)
  @ApiPropertyOptional({
    description:
      'The user role type to filter by. Use 0 to filter users without a role.',
  })
  @IsOptional()
  userRoleTypeId?: number;
}
