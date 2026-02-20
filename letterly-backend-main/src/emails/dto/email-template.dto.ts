import { ApiProperty } from '@nestjs/swagger';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { LanguageDto } from '../../languages/dto/language/language.dto';
import { Expose } from 'class-transformer';

export class EmailTemplateDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty({ type: Number })
  @Expose()
  language: LanguageDto;

  @ApiProperty({ type: Number })
  @Expose()
  organization: OrganizationDto;

  @ApiProperty()
  @Expose()
  subject: string;

  @ApiProperty()
  @Expose()
  text: string;

  @ApiProperty()
  purposeDescription: string;
}
