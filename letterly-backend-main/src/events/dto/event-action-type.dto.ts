import { ApiProperty } from '@nestjs/swagger';
import { LanguageDto } from '../../languages/dto/language/language.dto';
export class EventActionTypeDto {
  @ApiProperty({ type: 'number' })
  id: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  action: string;

  @ApiProperty()
  language: LanguageDto;
}
