import { Exclude, Expose, Type } from 'class-transformer';
import { EmailDto } from '../../emails/dto/email.dto';
import { NotificationCreatedByUserDto } from './notification-createdByUser.dto';
import { NotificationEmailTemplateDto } from './notification-emailTemplate.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { LanguageDto } from '../../languages/dto/language/language.dto';
import { ApiProperty } from '@nestjs/swagger';

export class NotificationEmailFullDto extends EmailDto {
  @Exclude()
  processed: boolean;

  @Exclude()
  organization: OrganizationDto;

  @Exclude()
  language: LanguageDto;

  @ApiProperty({ type: Number })
  @Expose()
  @Type(() => NotificationEmailTemplateDto)
  emailTemplate: NotificationEmailTemplateDto;

  @ApiProperty({ type: Number })
  @Expose()
  @Type(() => NotificationCreatedByUserDto)
  createdByUser: NotificationCreatedByUserDto;
}
