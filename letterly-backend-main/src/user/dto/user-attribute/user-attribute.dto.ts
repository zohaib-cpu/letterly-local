import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { AttributeDto } from '../attribute/attribute.dto';
import { BasicUserDto } from '../basic-user.dto';

export class UserAttributeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty({ type: () => OrganizationDto })
  @Type(() => OrganizationDto)
  @Expose()
  organization: OrganizationDto;

  @ApiProperty({ type: () => BasicUserDto })
  @Type(() => BasicUserDto)
  @Expose()
  user: BasicUserDto;

  @ApiProperty({ type: () => AttributeDto })
  @Type(() => AttributeDto)
  @Expose()
  attribute: AttributeDto;

  @ApiProperty()
  @Expose()
  value: string;
}
