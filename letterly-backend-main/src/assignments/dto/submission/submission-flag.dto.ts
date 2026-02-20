import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsBoolean } from 'class-validator';

export class UpdateSubmissionToBePublishedDto {
  @Expose()
  @ApiProperty()
  @IsBoolean()
  isReadyToBePublished: boolean;
}

export class UpdateSubmissionPlagiarismDto {
  @Expose()
  @ApiProperty()
  @IsBoolean()
  isPlagiarism: boolean;
}

export class UpdateSubmissionPublishingDeniedDto {
  @Expose()
  @ApiProperty()
  @IsBoolean()
  isPublishingDenied: boolean;
}
