import { IsNotEmpty, IsInt, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GenerateEmailDistributionStringDto {
  @ApiProperty({ description: 'Id of email template', type: 'number' })
  @IsInt()
  @IsNotEmpty()
  emailTemplateId: number;

  @ApiProperty({ description: 'Data to be passed to the email template' })
  @IsOptional()
  data?: any;
}
