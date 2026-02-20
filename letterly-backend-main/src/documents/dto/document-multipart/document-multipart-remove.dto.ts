import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class RemoveUploadDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  @IsNotEmpty()
  documentId: number;
}
