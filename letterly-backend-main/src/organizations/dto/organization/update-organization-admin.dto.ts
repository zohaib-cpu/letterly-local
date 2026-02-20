import { PartialType, OmitType, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateOrganizationDto } from './create-organization.dto';
import { IsOptional } from 'class-validator';

export class UpdateOrganizationAdminDto extends PartialType(
  OmitType(CreateOrganizationDto, [
    'cloneFromOrganizationId',
    'organizationCategoryId',
    'active',
    'isTemplate',
    'videoMaxFileSize',
    'documentMaxFileSize',
  ] as const),
) {
  @ApiPropertyOptional({
    type: [Number],
    description: 'The IDs of the files to remove',
    required: false,
  })
  @IsOptional()
  filesToRemove?: number[];
}
