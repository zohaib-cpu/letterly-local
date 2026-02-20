import { ApiProperty } from '@nestjs/swagger';
import { CityDto } from '../../../common/dto/city.dto';
import { CountryDto } from '../../../common/dto/country.dto';
import { PostalCodeDto } from '../../../common/dto/postal-code.dto';
import { StateProvinceDto } from '../../../common/dto/state-province.dto';
import { UserEmailDto } from '../user-email.dto';
import { Expose, Type } from 'class-transformer';
import { UserPhoneDto } from '../user-phone.dto';
import { ClassDto } from '../../../classes/dto/class/classes.dto';
import { ClassTopicDto } from '../../../classes/dto/class-topic/class-topic.dto';
import { UserEducationalBackgroundDto } from '../user-educational-background.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';

export class AdminCoachDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  middleName?: string;

  @ApiProperty()
  @Expose()
  lastName: string;

  @ApiProperty()
  @Expose()
  suffix: string;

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
  @Type(() => CityDto)
  @Expose()
  city: CityDto;

  @ApiProperty({ type: () => CountryDto })
  @Type(() => CountryDto)
  @Expose()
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

  @ApiProperty({ type: () => [ClassDto] })
  @Expose()
  @Type(() => ClassDto)
  classes?: ClassDto[];

  @ApiProperty({ type: () => [ClassTopicDto] })
  @Expose()
  @Type(() => ClassTopicDto)
  classTopics?: ClassTopicDto[];

  @ApiProperty()
  @Expose()
  dateOfBirth: Date;

  @ApiProperty({ type: () => [UserEducationalBackgroundDto] })
  @Expose()
  @Type(() => UserEducationalBackgroundDto)
  userEducationalBackground?: UserEducationalBackgroundDto[];

  @ApiProperty({ type: () => OrganizationDto })
  @Type(() => OrganizationDto)
  @Expose()
  organization: OrganizationDto;

  @ApiProperty()
  @Expose()
  active: boolean;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
