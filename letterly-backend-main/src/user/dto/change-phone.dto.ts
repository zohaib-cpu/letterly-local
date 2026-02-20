import { ApiProperty } from '@nestjs/swagger';
import { IsPhoneNumber } from 'class-validator';

export class ChangePhoneDto {
  @ApiProperty()
  @IsPhoneNumber()
  newPhoneNumber: string;
}
