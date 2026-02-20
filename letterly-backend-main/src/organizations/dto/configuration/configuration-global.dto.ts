import { ApiProperty, PartialType, PickType } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { OrganizationDto } from '../organization/organization.dto';

export class ConfigurationGlobalDto extends PartialType(
  PickType(OrganizationDto, [
    'id',
    'colors',
    'css',
    'videoMaxFileSize',
    'documentMaxFileSize',
    'logo',
    'favicon',
    'banner',
    'frontendUrl',
    'organizationName',
  ] as const),
) {
  @Expose()
  @ApiProperty({ required: false })
  configuration?: Record<string, string>;
}
