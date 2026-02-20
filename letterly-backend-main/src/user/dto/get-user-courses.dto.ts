import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { PageOptionsDto } from 'src/common/dto/page-options.dto';

@Expose()
export class GetUserCoursesDto extends PageOptionsDto {
  constructor({ paid }: { paid?: boolean } = {}) {
    super();
    this.paid = paid;
  }

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  paid: boolean = null;
}
