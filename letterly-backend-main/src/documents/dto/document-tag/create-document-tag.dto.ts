import { IsNotEmpty, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDocumentTagDto {
  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  documentTagTypeId: number;

  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  documentLinkIdTypeId: number;

  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  ownerId: number;

  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  userId: number;

  @ApiProperty({ required: true })
  @IsString()
  metaDataValue: string;
}
