import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { EmailDto } from '../../emails/dto/email.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';

export class NotificationDto extends EmailDto {
  @ApiProperty({ type: Number })
  @Exclude()
  organization: OrganizationDto;
}
