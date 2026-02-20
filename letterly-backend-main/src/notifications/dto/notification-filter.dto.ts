import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsOptional } from 'class-validator';
import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { TransformBooleanString } from '../../util/transform-boolean-string';
import { Transform } from 'class-transformer';
import { transformArrayFromString } from '../../helpers/transform';

export class NotificationFilterDto extends PageOptionsDto {
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @TransformBooleanString()
  acknowledged?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  createdFrom?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  createdTo?: string;

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  recordTypeId?: number[];
}
