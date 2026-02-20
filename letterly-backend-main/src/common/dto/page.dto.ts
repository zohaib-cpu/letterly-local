import { ApiProperty } from '@nestjs/swagger';
import { IsArray } from 'class-validator';
import { PageMetaDto } from './page-meta.dto';
import { Exclude, Expose, Type } from 'class-transformer';
@Expose()
export class PageDto<T> {
  @Exclude()
  // eslint-disable-next-line @typescript-eslint/ban-types
  private type: Function;

  @Expose()
  @IsArray()
  @ApiProperty({ isArray: true })
  @Type((options) => {
    return (options.object as PageDto<T>).type;
  })
  readonly data: T[];

  @Expose()
  @ApiProperty({ type: () => PageMetaDto })
  readonly meta: PageMetaDto;

  // eslint-disable-next-line @typescript-eslint/ban-types
  constructor(type: Function, data: T[], meta: PageMetaDto) {
    this.type = type;
    this.data = data;
    this.meta = meta;
  }
}
