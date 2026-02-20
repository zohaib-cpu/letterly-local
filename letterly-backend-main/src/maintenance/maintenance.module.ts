import { forwardRef, Module } from '@nestjs/common';
import { MaintenanceController } from './maintenance.controller';
import { MaintenanceService } from './maintenance.service';
import { EmailModule } from '../emails/email.module';
import { UserModule } from '../user/user.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { ConfigModule } from '@nestjs/config';
import { LanguagesModule } from '../languages/languages.module';

@Module({
  imports: [
    EmailModule,
    forwardRef(() => UserModule),
    forwardRef(() => OrganizationsModule),
    forwardRef(() => LanguagesModule),
    ConfigModule,
  ],
  controllers: [MaintenanceController],
  providers: [MaintenanceService],
})
export class MaintenanceModule {}
