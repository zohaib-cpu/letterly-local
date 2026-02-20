import { Expose } from 'class-transformer';
import { EnrollToCourseDto } from '../../../programs/dto/enroll-to-course.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class SppStudentEnrollDto extends EnrollToCourseDto {
  @ApiProperty({
    description: 'The organization ID',
    example: 1,
  })
  @IsNumber()
  @Expose()
  organizationId: number;

  @ApiProperty({
    description: 'The parent ID',
    example: 1,
  })
  @IsNumber()
  @Expose()
  parentId: number;

  @ApiProperty({
    description: 'The payment ID',
    example: 'pi_1234567890',
  })
  @IsString()
  @Expose()
  paymentId: string;
}
