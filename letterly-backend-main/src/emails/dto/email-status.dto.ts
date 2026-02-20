import { ApiProperty } from '@nestjs/swagger';
import { LanguageDto } from '../../languages/dto/language/language.dto';
import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { Expose } from 'class-transformer';

export class EmailStatusDto {
  @ApiProperty({ type: Number })
  @IsInt()
  @IsNotEmpty()
  @Expose()
  id: number;

  @ApiProperty({ type: Number })
  @Expose()
  language: LanguageDto;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @Expose()
  emailStatus: string;

  @ApiProperty()
  @IsString()
  @Expose()
  textColor: string;

  @ApiProperty()
  @IsString()
  @Expose()
  @Expose()
  boxColor: string;
}
