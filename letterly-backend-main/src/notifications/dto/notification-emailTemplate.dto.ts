import { Exclude } from 'class-transformer';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { LanguageDto } from '../../languages/dto/language/language.dto';
import { EmailTemplateDto } from '../../emails/dto/email-template.dto';

export class NotificationEmailTemplateDto extends EmailTemplateDto {
  @Exclude()
  id: number;

  @Exclude()
  organization: OrganizationDto;

  @Exclude()
  language: LanguageDto;

  @Exclude()
  template: string;

  @Exclude()
  text: string;

  @Exclude()
  purposeDescription: string;
}
