import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SimpleOrganizationDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  public organizationName: string;

  @Expose()
  @ApiProperty()
  public organizationShortName: string;

  @Expose()
  @ApiProperty({ required: false })
  public frontendUrl: string;
}
