import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BasicUserDto } from './basic-user.dto';
import { Expose, Type } from 'class-transformer';
import { IsOptional } from 'class-validator';
import { UserAttributeDto } from './user-attribute/user-attribute.dto';
import { UserNoteDto } from './user-note.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserRoleTypeDto } from './user-role-type.dto';

export class AdminUserDto extends BasicUserDto {
  @IsOptional()
  public parentGuardianEmail?: string;

  @Expose()
  @ApiPropertyOptional({ required: false })
  @IsOptional()
  public globalToken?: string;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @Type(() => OrganizationDto)
  public organization?: OrganizationDto;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  public organizationId?: number;

  @ApiProperty({ type: () => UserAttributeDto })
  @Type(() => UserAttributeDto)
  @Expose()
  userAttributes: UserAttributeDto[];

  @ApiProperty({ type: () => UserNoteDto })
  @Type(() => UserNoteDto)
  @Expose()
  userNotes: UserNoteDto[];

  @ApiProperty({ type: () => UserRoleTypeDto, isArray: true })
  @Type(() => UserRoleTypeDto)
  @Expose()
  userRoleTypes: UserRoleTypeDto[];
}
