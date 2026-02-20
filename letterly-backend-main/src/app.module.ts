// Trigger staging build - test comment change
import { SentryModule } from '@sentry/nestjs/setup';
import typeorm from './config/typeorm';
import sendgrid from './config/sendgrid';
import { MiddlewareConsumer, Module } from '@nestjs/common';
import { OrganizationsModule } from './organizations/organization.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ProgramsModule } from './programs/programs.module';
import { AssignmentsModule } from './assignments/assignment.module';
import { ClassesModule } from './classes/classes.module';
import { CommonModule } from './common/common.module';
import { DocumentsModule } from './documents/documents.module';
import { EventsModule } from './events/events.module';
import { EmailModule } from './emails/email.module';
import { BookmarksModule } from './bookmarks/bookmarks.module';
import { StatisticsModule } from './statistics/statistics.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { LanguagesModule } from './languages/languages.module';
import { PaymentsModule } from './payments/payments.module';
import { LanguageMiddleware } from './languages/middlewares/language.middleware';
import { AwsModule } from './aws/aws.module';
import aws from './config/aws';
import app from './config/app';
import openai from './config/open-ai';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { NotificationsModule } from './notifications/notifications.module';
import { ScheduleModule } from '@nestjs/schedule';
import { DebugModule } from './debug/debug.module';
import { AIModule } from './ai/ai.module';
import { MuxModule } from './mux/mux.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { SearchModule } from './search/search.module';
import mux from './config/mux';
import honeypot from './config/honeypot';
import { HoneypotMiddleware } from './util/honeypot.middleware';
import { PasswordPolicyModule } from './password-policies/password-policy.module';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { HttpModule } from '@nestjs/axios';
import { ViralLoopsModule } from './viral-loops/viral-loops.module';
import { UrlModule } from './url/url.module';
import { DefaultsModule } from './defaults/defaults.module';
import { SentryDebugModule } from './sentry/sentry.module';
import { CacheModule } from './cache/cache.module';
import { AuthEventsModule } from './auth-events/auth-events.module';
import { SocialLoginModule } from './social-login/social-login.module';
import { HooksModule } from './hooks/hooks.module';
import { SinglePurchasePageModule } from './single-purchase-page/single-purchase-page.module';
import { SqlModule } from './sql/sql.module';
@Module({
  imports: [
    SentryModule.forRoot(),
    HttpModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      load: [typeorm, aws, app, sendgrid, openai, mux, honeypot],
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) =>
        configService.get('typeorm'),
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 500,
      },
    ]),
    SinglePurchasePageModule,
    ViralLoopsModule,
    EventEmitterModule.forRoot(),
    CommonModule,
    OrganizationsModule,
    AuthModule,
    UserModule,
    ProgramsModule,
    AssignmentsModule,
    ClassesModule,
    DocumentsModule,
    EventsModule,
    EmailModule,
    BookmarksModule,
    StatisticsModule,
    PaymentsModule,
    LanguagesModule,
    AwsModule,
    CacheModule,
    NotificationsModule,
    DebugModule,
    AIModule,
    MuxModule,
    DashboardModule,
    SearchModule,
    PasswordPolicyModule,
    MaintenanceModule,
    UrlModule,
    DefaultsModule,
    SentryDebugModule,
    AuthEventsModule,
    SocialLoginModule,
    HooksModule,
    SqlModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(HoneypotMiddleware, LanguageMiddleware)
      .exclude('database/migrate')
      .forRoutes('*');
  }
}
