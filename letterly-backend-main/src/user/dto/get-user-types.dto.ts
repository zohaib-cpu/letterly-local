import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNumber, IsOptional } from 'class-validator';
import { PageOptionsDto } from 'src/common/dto/page-options.dto';

@Expose()
export class GetUserTypesDto extends PageOptionsDto {
  @ApiProperty({
    required: false,
    description: 'Filter roles based on the provided user type privilege',
  })
  @IsNumber()
  @IsOptional()
  userType?: number;
}
