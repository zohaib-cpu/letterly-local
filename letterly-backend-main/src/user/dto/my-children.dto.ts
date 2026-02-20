import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsInt, IsString } from 'class-validator';
import { UserLinkStatusDto } from './user-link-status.dto';

export class MyChildrenDto {
  @ApiProperty({
    example: 1,
    description: 'The id of the user link',
    type: 'number',
  })
  @IsInt()
  @Expose()
  id: number;

  @ApiProperty({
    example: 1,
    description: 'The id of the student',
    type: 'number',
  })
  @IsInt()
  @Expose()
  studentId: number;

  @ApiProperty({
    example: 'John',
    description: 'The first name of the student',
  })
  @IsString()
  @Expose()
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'The last name of the student' })
  @IsString()
  @Expose()
  lastName: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'The email of the student',
  })
  @IsString()
  @Expose()
  email: string;

  @ApiProperty({
    example: 'Parent',
    description: 'The relation of the student to the parent',
  })
  @IsString()
  @Expose()
  relation: string;

  @ApiProperty({
    description: 'The status of the user link',
  })
  @Expose()
  linkStatus: UserLinkStatusDto;
}
