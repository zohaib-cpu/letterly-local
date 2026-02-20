import {
  ApiHideProperty,
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';
import { CityDto } from '../../common/dto/city.dto';
import { CountryDto } from '../../common/dto/country.dto';
import { PostalCodeDto } from '../../common/dto/postal-code.dto';
import { StateProvinceDto } from '../../common/dto/state-province.dto';
import { UserType } from '../entities/user-type.entity';
import { GroupNumber } from '../entities/group-number.entity';
import { UserLinkStatus } from '../entities/user-link-status.entity';
import { UserEmailDto } from './user-email.dto';
import { Exclude, Expose, Type } from 'class-transformer';
import { IsDateString, Matches, MaxLength } from 'class-validator';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { UserPhoneDto } from './user-phone.dto';
import { HouseholdDto } from './household.dto';
import { UserGuardianDto } from './guardian.dto';
import { DocumentTypeDto } from '../../documents/dto/document-type/document-type.dto';
import { UserNoteDto } from './user-note.dto';
import { UserAttributeDto } from './user-attribute/user-attribute.dto';
import { SimpleOrganizationDto } from '../../organizations/dto/organization/simple-organization.dto';

export class UserDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty({ type: 'number' })
  @Exclude()
  platformId: number;

  @ApiProperty()
  cognitoId: string;

  @ApiProperty()
  cognitoUsername: string;

  @Expose()
  @ApiHideProperty()
  organization: SimpleOrganizationDto;

  @ApiProperty({ type: () => UserType })
  userType: UserType;

  @ApiProperty()
  @Expose()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  middleName?: string;

  @ApiProperty()
  @Expose()
  lastName: string;

  @ApiProperty()
  suffix: string;

  @ApiProperty()
  fullUserName: string;

  @ApiProperty()
  address1: string;

  @ApiProperty({ required: false, nullable: true })
  address2?: string;

  @ApiProperty({ type: () => CityDto })
  city: CityDto;

  @ApiProperty({ type: () => CountryDto })
  country: CountryDto;

  @ApiProperty({ type: () => StateProvinceDto })
  stateProvince: StateProvinceDto;

  @ApiProperty({ type: () => PostalCodeDto })
  postalCode: PostalCodeDto;

  @ApiProperty()
  sameAsBillingAddress: boolean;

  @ApiProperty()
  billingAddress1: string;

  @ApiProperty({ required: false, nullable: true })
  billingAddress2?: string;

  @ApiProperty({ type: () => CityDto })
  billingCity: CityDto;

  @ApiProperty({ type: () => CountryDto })
  billingCountry: CountryDto;

  @ApiProperty({ type: () => StateProvinceDto })
  billingStateProvince: StateProvinceDto;

  @ApiProperty({ type: () => PostalCodeDto })
  billingPostalCode: PostalCodeDto;

  @ApiProperty({ type: () => UserEmailDto })
  @Expose()
  userEmail: UserEmailDto;

  @ApiProperty({ default: null, nullable: true })
  emailPendingVerification: boolean | null;

  @ApiProperty({ type: () => UserPhoneDto })
  userPhone: UserPhoneDto;

  @ApiProperty({ default: null, nullable: true })
  phonePendingVerification: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @MaxLength(10)
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format',
  })
  @IsDateString({ strict: true })
  dateOfBirth?: Date;

  @Expose()
  @ApiProperty({ required: false, nullable: true })
  termsAcceptedAt?: Date;

  @Expose()
  @ApiProperty({ required: false, nullable: true })
  smsAcceptedAt?: Date;

  @ApiProperty({ required: false, nullable: true })
  age?: number;

  @ApiProperty({ type: () => GroupNumber })
  groupNumber: GroupNumber;

  @ApiProperty({ required: false, nullable: true })
  login?: string;

  @ApiProperty()
  @Exclude()
  hashedPassword?: string;

  @ApiProperty()
  @Exclude()
  passwordExpiration?: Date;

  @ApiProperty()
  @Exclude()
  passwordReset?: string;

  @Exclude()
  @ApiProperty({ required: false, nullable: true })
  globalToken?: string;

  @ApiProperty({ required: false, nullable: true })
  bioDescription?: string;

  @ApiProperty({ type: () => DocumentDto, required: false, nullable: true })
  @Type(() => DocumentDto)
  bioPicture?: DocumentDto;

  @ApiProperty({ required: false, nullable: true })
  tutoringClassAssigned?: boolean;

  @ApiProperty()
  active: boolean;

  @ApiProperty({ type: () => UserLinkStatus })
  userLinkStatus: UserLinkStatus;

  @ApiProperty({ type: () => UserDto, required: false, nullable: true })
  primaryContactUser?: UserDto;

  @ApiProperty({ type: () => HouseholdDto, required: false, nullable: true })
  household?: HouseholdDto;

  @ApiProperty({
    type: () => [UserGuardianDto],
    required: false,
    nullable: true,
  })
  guardians?: UserGuardianDto[];

  @ApiProperty({ required: false, nullable: true })
  isSSO?: boolean;

  @ApiProperty({ required: false, nullable: true })
  googleUserId?: string;

  @ApiProperty({ required: false, default: false })
  isFirstLogin?: boolean;

  @ApiProperty({ type: () => [DocumentTypeDto] })
  allowedDocumentTypes?: DocumentTypeDto[];

  @ApiProperty({ required: false, default: false })
  copyAddressFromParent?: boolean;

  @ApiProperty({
    type: () => [UserAttributeDto],
    required: false,
    nullable: true,
  })
  @Type(() => UserAttributeDto)
  @Expose()
  userAttributes?: UserAttributeDto[];

  @ApiProperty({ type: () => [UserNoteDto], required: false, nullable: true })
  @Type(() => UserNoteDto)
  @Expose()
  userNotes?: UserNoteDto[];

  @ApiPropertyOptional({ nullable: true })
  @Type(() => String)
  viralLoopsReferrer?: string;

  @ApiPropertyOptional({ nullable: true })
  @Type(() => String)
  viralLoopsReferralCode?: string;

  @ApiPropertyOptional({ default: false })
  @Type(() => Boolean)
  viralLoopsInvited?: boolean;

  @ApiPropertyOptional({ default: false })
  @Type(() => Boolean)
  viralLoopsPurchaser?: boolean;

  @ApiProperty({ default: false })
  @Type(() => Boolean)
  isPasswordExpired?: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
