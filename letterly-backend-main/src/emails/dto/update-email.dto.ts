import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateEmailDto } from './create-email.dto';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateEmailDto extends PartialType(CreateEmailDto) {
  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  processed?: boolean = false;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  acknowledged?: boolean = false;
}
