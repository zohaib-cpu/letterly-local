import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsEmail, IsOptional, IsPhoneNumber } from 'class-validator';

export class EventUserCognitoCreatedDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  organizationId: number;

  @Expose()
  @ApiProperty()
  cognitoId: string;

  @Expose()
  @ApiProperty({ type: 'number' })
  @IsOptional()
  userId?: number;

  @Expose()
  @ApiProperty()
  @IsEmail()
  email: string;

  @Expose()
  @ApiProperty()
  password: string;

  @Expose()
  @ApiProperty()
  @IsPhoneNumber()
  @IsOptional()
  phone_number?: string;

  @Expose()
  @ApiProperty()
  organizationSlug: string;
}
