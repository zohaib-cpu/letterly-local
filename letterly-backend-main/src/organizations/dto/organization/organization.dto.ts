import { ApiProperty } from '@nestjs/swagger';
import { OrganizationCategoryDto } from '../organization-category/organization-category.dto';
import { ConfigurationDto } from '../configuration/configuration.dto';
import { DocumentBucketDto } from '../../../documents/dto/document-bucket/document-bucket.dto';
import { Expose, Type } from 'class-transformer';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { RubricNameDto } from '../../../assignments/dto/rubric/rubric-name.dto';
import { OrganizationColorsDto } from './organization-colors.dto';
import { PaymentProcessorDto } from '../../../payments/dto/payment-processor.dto';
import { EncryptedField } from '../../../common/decorators/encrypt.decorator';

export class OrganizationDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  public organizationName: string;

  @Expose()
  @ApiProperty()
  public organizationShortName: string;

  @Expose()
  @ApiProperty()
  public meetingPortal: boolean;

  @Expose()
  @ApiProperty()
  public pointOfContactName: string;

  @Expose()
  @ApiProperty()
  public pointOfContactPhoneNumber: string;

  @Expose()
  @ApiProperty()
  public pointOfContactEmailAddress: string;

  @Expose()
  @ApiProperty({ required: false, type: () => OrganizationColorsDto })
  @Type(() => OrganizationColorsDto)
  public colors?: Record<string, string>;

  @Expose()
  @ApiProperty({ required: false })
  public notes?: string;

  @Expose()
  @ApiProperty({ required: false })
  public css?: string;

  @Expose()
  @ApiProperty()
  public active: boolean;

  @Expose()
  @ApiProperty()
  public order: number;

  @Expose()
  @ApiProperty()
  @Type(() => OrganizationCategoryDto)
  public organizationCategory: OrganizationCategoryDto;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => DocumentDto)
  public logo?: DocumentDto;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => DocumentDto)
  public favicon?: DocumentDto;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => DocumentDto)
  public banner?: DocumentDto;

  @Expose()
  @ApiProperty()
  public isTemplate: boolean;

  @Expose()
  @ApiProperty()
  @Type(() => ConfigurationDto)
  public configuration: ConfigurationDto;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentBucketDto)
  public documentBucket: DocumentBucketDto;

  @Expose()
  @ApiProperty()
  @Type(() => RubricNameDto)
  rubricName: RubricNameDto;

  @Expose()
  @ApiProperty({ required: false })
  public studentCount?: number;

  @Expose()
  @ApiProperty({ required: false })
  public coachCount?: number;

  @Expose()
  @ApiProperty({ required: false, type: 'number' })
  @Type(() => Number)
  public videoMaxFileSize: number;

  @Expose()
  @ApiProperty({ required: false, type: 'number' })
  @Type(() => Number)
  public documentMaxFileSize: number;

  @Expose()
  @EncryptedField()
  @ApiProperty({ required: false })
  public openAiKey: string;

  @Expose()
  @ApiProperty({ required: false })
  public wordpressApiEnabled: boolean;

  @Expose()
  @EncryptedField()
  @ApiProperty({ required: false })
  public wordpressApiKey: string;

  @Expose()
  @ApiProperty({ required: false })
  public wordpressApiUrl: string;

  @Expose()
  @EncryptedField()
  @ApiProperty({ required: false })
  public wordpressInApiKey: string;

  @Expose()
  @ApiProperty({ required: false, type: () => PaymentProcessorDto })
  @Type(() => PaymentProcessorDto)
  public paymentProcessor: PaymentProcessorDto;

  @Expose()
  @ApiProperty({ required: false })
  public frontendUrl: string;

  @Expose()
  @ApiProperty({ required: false })
  public robotsTxt: string;
}
