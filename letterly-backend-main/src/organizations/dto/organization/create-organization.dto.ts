import {
  IsAlphanumeric,
  IsBoolean,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
  IsNumber,
  IsLowercase,
  Min,
  Max,
  ValidateNested,
  MaxLength,
  IsUrl,
} from 'class-validator';
import { IsOrganizationTypeExist } from '../../validators/organization-type-exists.validator';
import { Transform, Type } from 'class-transformer';
import { IsUnique } from '../../../common/validators/is-unique.validator';
import { Organization } from '../../entities/organization.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CanOrganizationBeCloned } from '../../validators/can-organization-be-cloned.validator';
import { OrganizationColorsDto } from './organization-colors.dto';
import { plainToClass } from 'class-transformer';
import { TransformBooleanString } from '../../../util/transform-boolean-string';

export class CreateOrganizationDto {
  @IsString()
  @IsUnique(Organization)
  @IsNotEmpty()
  @ApiProperty()
  organizationName: string;

  @Transform(({ value }) => value?.replaceAll(' ', '-'))
  @IsAlphanumeric()
  @IsLowercase()
  @IsUnique(Organization)
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  readonly organizationShortName: string;

  @Type(() => Number)
  @IsOrganizationTypeExist()
  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  readonly organizationCategoryId: number;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  logo?: Express.Multer.File;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  favicon?: Express.Multer.File;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  banner?: Express.Multer.File;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly meetingPortal: boolean = true;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-zA-Z '.-]*$/)
  @ApiProperty()
  readonly pointOfContactName: string;

  @IsString()
  @IsPhoneNumber()
  @IsNotEmpty()
  @ApiProperty()
  readonly pointOfContactPhoneNumber: string;

  @IsString()
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  readonly pointOfContactEmailAddress: string;

  @IsOptional()
  @ValidateNested({ each: true })
  @ApiProperty({ required: false, type: OrganizationColorsDto })
  @Type(() => OrganizationColorsDto)
  @Transform(({ value }) => {
    try {
      const parsedValue = typeof value === 'string' ? JSON.parse(value) : value;
      return plainToClass(OrganizationColorsDto, parsedValue);
    } catch (e) {
      return value;
    }
  })
  readonly colors?: OrganizationColorsDto;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  readonly notes?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  readonly css?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({
    type: String,
    description: 'The robots.txt to update',
    required: false,
  })
  robotsTxt?: string;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly active: boolean = true;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly isTemplate: boolean = false;

  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @IsOptional()
  readonly rubricNameId?: number;

  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @CanOrganizationBeCloned()
  @IsOptional()
  readonly cloneFromOrganizationId?: number;

  @ApiPropertyOptional({ type: 'number' })
  @Max(10000000000)
  @Min(1000000)
  @IsNumber()
  @IsOptional()
  readonly videoMaxFileSize?: number;

  @ApiPropertyOptional({ type: 'number' })
  @Max(5000000000)
  @Min(1000000)
  @IsNumber()
  @IsOptional()
  readonly documentMaxFileSize?: number;

  @ApiPropertyOptional({ type: 'string' })
  @MaxLength(500)
  @IsString()
  @IsOptional()
  readonly openAiKey?: string;

  @ApiPropertyOptional({ type: 'boolean' })
  @IsBoolean()
  @IsOptional()
  @TransformBooleanString()
  readonly wordpressApiEnabled?: boolean;

  @ApiPropertyOptional({ type: 'string' })
  @MaxLength(500)
  @IsString()
  @IsOptional()
  readonly wordpressApiKey?: string;

  @ApiPropertyOptional({ type: 'string' })
  @MaxLength(500)
  @IsString()
  @IsOptional()
  readonly wordpressApiUrl?: string;

  @ApiPropertyOptional({ type: 'string' })
  @MaxLength(500)
  @IsString()
  @IsOptional()
  readonly wordpressInApiKey?: string;

  @ApiPropertyOptional({ type: 'string' })
  @MaxLength(500)
  @IsString()
  @IsOptional()
  readonly stripeSecretKey: string;

  @ApiPropertyOptional({ type: 'string' })
  @MaxLength(500)
  @IsString()
  @IsOptional()
  readonly stripeWebhookSecret?: string;

  @ApiPropertyOptional({ type: 'string', format: 'uri' })
  @MaxLength(255)
  @IsUrl({
    require_protocol: true,
    require_host: true,
  })
  @IsOptional()
  frontendUrl?: string;
}
