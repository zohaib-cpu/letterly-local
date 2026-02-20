import { Exclude, Expose, Type } from 'class-transformer';
import { EmailDto } from '../../emails/dto/email.dto';
import { NotificationCreatedByUserDto } from './notification-createdByUser.dto';
import { ApiProperty } from '@nestjs/swagger';

export class NotificationEmailDto extends EmailDto {
  @Exclude()
  distributionString: any;

  @Exclude()
  processed: boolean;

  @ApiProperty({ type: Number })
  @Expose()
  @Type(() => NotificationCreatedByUserDto)
  createdByUser: NotificationCreatedByUserDto;

  @ApiProperty({ type: Object })
  @Exclude()
  data: any;
}
