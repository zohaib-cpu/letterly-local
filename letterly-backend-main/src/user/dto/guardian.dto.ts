import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { CityDto } from '../../common/dto/city.dto';
import { CountryDto } from '../../common/dto/country.dto';
import { PostalCodeDto } from '../../common/dto/postal-code.dto';
import { StateProvinceDto } from '../../common/dto/state-province.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserEmailDto } from './user-email.dto';
import { Exclude, Expose, Type } from 'class-transformer';
import { UserPhoneDto } from './user-phone.dto';
import { HouseholdDto } from './household.dto';
import { UserTypeDto } from './user-type.dto';
import { UserLinkTypeDto } from './user-link-type.dto';

export class UserGuardianDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty({ type: 'number' })
  @Exclude()
  platformId: number;

  @Exclude()
  @ApiHideProperty()
  organization: OrganizationDto;

  @ApiProperty({ type: () => UserTypeDto })
  @Expose()
  @Type(() => UserTypeDto)
  userType: UserTypeDto;

  @ApiProperty()
  @Expose()
  firstName: string;

  @ApiProperty()
  @Expose()
  lastName: string;

  @ApiProperty()
  @Expose()
  fullUserName: string;

  @ApiProperty()
  @Expose()
  address1: string;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  address2?: string;

  @ApiProperty({ type: () => CityDto })
  @Expose()
  @Type(() => CityDto)
  city: CityDto;

  @ApiProperty({ type: () => CountryDto })
  @Expose()
  @Type(() => CountryDto)
  country: CountryDto;

  @ApiProperty({ type: () => StateProvinceDto })
  @Type(() => StateProvinceDto)
  @Expose()
  stateProvince: StateProvinceDto;

  @ApiProperty({ type: () => PostalCodeDto })
  @Type(() => PostalCodeDto)
  @Expose()
  postalCode: PostalCodeDto;

  @ApiProperty({ type: () => UserEmailDto })
  @Type(() => UserEmailDto)
  @Expose()
  userEmail: UserEmailDto;

  @ApiProperty({ type: () => UserPhoneDto })
  @Type(() => UserPhoneDto)
  @Expose()
  userPhone: UserPhoneDto;

  @ApiProperty({ type: () => HouseholdDto, required: false, nullable: true })
  @Expose()
  @Type(() => HouseholdDto)
  household?: HouseholdDto;

  @ApiProperty({ type: () => UserLinkTypeDto })
  @Expose()
  @Type(() => UserLinkTypeDto)
  userLinkType: UserLinkTypeDto;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
