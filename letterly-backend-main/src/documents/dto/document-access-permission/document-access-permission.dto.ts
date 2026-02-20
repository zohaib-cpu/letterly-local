import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class DocumentAccessPermissionDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  documentAccessPermissionName: string;
}
