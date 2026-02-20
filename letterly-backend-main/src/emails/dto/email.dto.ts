import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsInt,
  IsBoolean,
  IsDate,
  IsString,
} from 'class-validator';
import { EmailTemplateDto } from './email-template.dto';
import { UserDto } from '../../user/dto/user.dto';
import { EventDto } from '../../events/dto/event.dto';
import { LanguageDto } from '../../languages/dto/language/language.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { EmailStatusDto } from './email-status.dto';
import { Expose, Type } from 'class-transformer';

export class EmailDto {
  @ApiProperty({ type: Number })
  @Expose()
  id: number;

  @ApiProperty({ type: Number })
  @Expose()
  organization: OrganizationDto;

  @ApiProperty({ type: Number })
  @Expose()
  language: LanguageDto;

  @ApiProperty({ type: String, required: false })
  @Expose()
  emailAddress?: string;

  @ApiProperty({ type: Number })
  @Expose()
  user: UserDto;

  @ApiProperty({ type: Number })
  @Expose()
  createdByUser: UserDto;

  @ApiProperty({ type: Number })
  @Expose()
  @Type(() => EmailTemplateDto)
  emailTemplate: EmailTemplateDto;

  @ApiProperty({ type: Boolean, default: false })
  @IsBoolean()
  @IsNotEmpty()
  @Expose()
  processed: boolean;

  @ApiProperty({ type: Date })
  @IsDate()
  @IsNotEmpty()
  @Expose()
  processingDateTime: Date;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  @Type(() => EventDto)
  @Expose()
  event: EventDto;

  @ApiProperty({ type: String })
  @IsString()
  @IsNotEmpty()
  @Expose()
  distributionString: string;

  @ApiProperty({ type: String, required: false })
  @IsString()
  @Expose()
  notificationString?: string;

  @ApiProperty({ type: Boolean, default: false })
  @IsBoolean()
  @IsNotEmpty()
  @Expose()
  acknowledged: boolean;

  @ApiProperty({ type: Number })
  @IsInt()
  @IsNotEmpty()
  @Expose()
  @Type(() => EmailStatusDto)
  emailStatus: EmailStatusDto;
}
