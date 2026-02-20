import { TypeOrmModule } from '@nestjs/typeorm';
import { forwardRef, Module } from '@nestjs/common';
import { City } from './entities/city.entity';
import { Country } from './entities/country.entity';
import { PostalCode } from './entities/postal-code.entity';
import { StateProvince } from './entities/state-province.entity';
import { TimeZone } from './entities/timezone.entity';
import { UniqueConstraint } from './validators/is-unique.validator';
import { ConfigModule } from '@nestjs/config';
import { ColorBand } from './entities/color-band.entity';
import { CountryController } from './controllers/country.controller';
import { CountryService } from './services/country.service';
import { StateProvinceService } from './services/state-province.service';
import { StateProvinceController } from './controllers/state-province.controller';
import { CityService } from './services/city.service';
import { CityController } from './controllers/city.controller';
import { TimezoneService } from './services/timezone.service';
import { TimezoneController } from './controllers/timezone.controller';
import { PostalCodeService } from './services/postal-code.service';
import { PostalCodeController } from './controllers/postal-code.controller';
import { ColorBandService } from './services/color-band.service';
import { ColorBandController } from './controllers/color-band.controller';
import { LanguagesModule } from '../languages/languages.module';
import { FiltersController } from './controllers/filters.controller';
import { AssignmentsModule } from '../assignments/assignment.module';
import { FiltersService } from './services/filters.service';
import { ClassesModule } from '../classes/classes.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { BookmarksModule } from '../bookmarks/bookmarks.module';
import { UserModule } from '../user/user.module';
import { SearchModule } from '../search/search.module';
import { EventsModule } from '../events/events.module';
import { ExistsConstraint } from './validators/exists.validator';
import { ProgramsModule } from '../programs/programs.module';
import { DynamicFiltersController } from './controllers/dynamic-filters.controller';
import { DynamicFiltersService } from './services/dynamic-filters.service';
import { MainController } from './controllers/main.controller';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      City,
      Country,
      PostalCode,
      StateProvince,
      TimeZone,
      ColorBand,
    ]),
    forwardRef(() => SearchModule),
    forwardRef(() => UserModule),
    forwardRef(() => OrganizationsModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => ClassesModule),
    forwardRef(() => BookmarksModule),
    forwardRef(() => LanguagesModule),
    forwardRef(() => ConfigModule),
    forwardRef(() => EventsModule),
    forwardRef(() => ProgramsModule),
  ],
  exports: [UniqueConstraint, ExistsConstraint, TimezoneService],
  providers: [
    ColorBandService,
    UniqueConstraint,
    ExistsConstraint,
    FiltersService,
    CountryService,
    StateProvinceService,
    CityService,
    PostalCodeService,
    DynamicFiltersService,
    TimezoneService,
  ],
  controllers: [
    ColorBandController,
    FiltersController,
    CountryController,
    StateProvinceController,
    CityController,
    PostalCodeController,
    DynamicFiltersController,
    TimezoneController,
    MainController,
  ],
})
export class CommonModule {}
