import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { AdminCoachDto } from './coach/coach.dto';

export class UserNoteDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  note: string;

  @ApiProperty({ type: () => AdminCoachDto })
  @Type(() => AdminCoachDto)
  @Expose()
  author: AdminCoachDto;

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
