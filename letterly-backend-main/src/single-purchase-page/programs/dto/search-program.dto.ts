import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { SspSearchDto } from '../../common/dto/search.dto';
import { IsNumber, IsOptional } from 'class-validator';

export class SearchProgramDto extends SspSearchDto {
  @ApiPropertyOptional({
    description: 'The organization ID',
    example: 1,
  })
  @IsNumber()
  @Expose()
  @IsOptional()
  organizationId: number;
}
