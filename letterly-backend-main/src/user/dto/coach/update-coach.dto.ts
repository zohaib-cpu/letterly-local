import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { CreateCoachDto } from './create-coach.dto';

export class UpdateCoachDto extends PartialType(CreateCoachDto) {
  @ApiProperty({
    type: 'array',
    items: {
      type: 'object',
      properties: {
        educationalSchool: { type: 'string' },
        graduationYear: { type: 'number' },
      },
    },
    required: false,
    description:
      'Array of educational backgrounds in format [{ educationalSchool: string, graduationYear: number }]. IT WILL OVERRIDE THE EXISTING EDUCATIONAL BACKGROUNDS IF PROVIDED (EVEN NULL)',
  })
  @IsOptional()
  educationalBackground?: Array<{
    educationalSchool: string;
    graduationYear: number;
  }>;
}
