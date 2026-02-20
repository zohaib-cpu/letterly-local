import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { SimpleUserDto } from '../../../user/dto/simple-user.dto';

export class AssignmentsByDateAssignmentStatusDto {
  @Expose()
  @ApiProperty({ type: () => SimpleUserDto })
  @Type(() => SimpleUserDto)
  user: SimpleUserDto;
}
