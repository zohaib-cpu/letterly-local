import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { AttributeDataTypeDto } from './attribute-data-type.dto';

export class AttributeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  code: string;

  @ApiProperty({ type: () => OrganizationDto })
  @Type(() => OrganizationDto)
  @Expose()
  organization: OrganizationDto;

  @ApiProperty({ type: () => AttributeDataTypeDto })
  @Type(() => AttributeDataTypeDto)
  @Expose()
  attributeDataType: AttributeDataTypeDto;

  @ApiProperty()
  @Expose()
  attributeName: string;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
