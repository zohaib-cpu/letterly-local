import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateClassTypeDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  classType: string;
}
