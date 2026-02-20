import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { PageOptionsDto } from '../../common/dto/page-options.dto';

export class FetchEffectiveCoachesDto extends PageOptionsDto {
  @ApiPropertyOptional({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  userAssignedCoachFirst?: boolean = true;
}
