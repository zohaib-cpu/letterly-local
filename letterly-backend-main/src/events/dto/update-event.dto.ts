import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateEventDto } from './create-event.dto';
import { IsNumber, IsOptional } from 'class-validator';

export class UpdateEventDto extends PartialType(CreateEventDto) {
  @ApiProperty({ default: 0 })
  @IsNumber()
  @IsOptional()
  processingAttempts?: number = 0;
}
