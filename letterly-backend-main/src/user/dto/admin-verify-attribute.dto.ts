import { IsArray, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

@Expose()
export class AdminVerifyAttributeDto {
  @ApiProperty({
    required: true,
    description: `Attributes to verify.`,
    enum: ['email', 'phone_number'],
    isArray: true,
  })
  @IsArray()
  @IsEnum(['email', 'phone_number'], { each: true })
  attributes: Array<'email' | 'phone_number'>;
}
