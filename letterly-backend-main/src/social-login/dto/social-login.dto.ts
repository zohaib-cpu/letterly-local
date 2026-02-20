import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class SocialLoginDto {
  @ApiProperty()
  @Type(() => String)
  @Expose()
  hash: string;

  @ApiProperty({ type: Number })
  @Type(() => Number)
  @Expose()
  userTypeId: number;

  @ApiProperty()
  @Type(() => String)
  @Expose()
  organizationSlug: string;

  @Expose()
  @ApiProperty()
  createdAt: Date;
}
