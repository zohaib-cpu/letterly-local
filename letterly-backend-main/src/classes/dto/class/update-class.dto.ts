import { ApiPropertyOptional, OmitType, PartialType } from '@nestjs/swagger';
import { CreateClassDto } from './create-class.dto';
import { IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateClassDto extends PartialType(
  OmitType(CreateClassDto, ['cloneFromClassId'] as const),
) {
  @ApiPropertyOptional({
    type: [Number],
    description: 'The IDs of the files to remove',
    required: false,
  })
  @IsOptional()
  filesToRemove?: number[];

  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: {
      type: 'number',
    },
    description:
      'Object with document IDs as keys and order positions as values',
    required: false,
    example: {
      '1': 1,
      '2': 2,
    },
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  })
  @IsOptional()
  reorderFiles?: Record<number, number>;
}
