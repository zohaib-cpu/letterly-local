import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentsModule } from 'src/payments/payments.module';
import { ProgramsModule } from 'src/programs/programs.module';
import { UserCourseController } from 'src/user/controllers/user-course/user-course.controller';
import { UserPaymentController } from 'src/user/controllers/user-payment/user-payment.controller';
import { UserCourseService } from 'src/user/services/user-course/user-course.service';
import { ClassesModule } from '../classes/classes.module';
import { DocumentsModule } from '../documents/documents.module';
import { LanguagesModule } from '../languages/languages.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { OrganizationContext } from '../organizations/services/organization-context.service';
import { AdminCoachController } from './controllers/coach/coach.controller';
import { MyStudentController } from './controllers/coach/my-student.controller';
import { OnboardingController } from './controllers/onboarding/onboarding.controller';
import { AdminStudentNotesController } from './controllers/student/student-notes.controller';
import { AdminStudentController } from './controllers/student/student.controller';
import { UserTypeController } from './controllers/user-type/user-type.controller';
import { UserController } from './controllers/user/user.controller';
import { AttributeDataType } from './entities/attribute-data-type.entity';
import { Attribute } from './entities/attribute.entity';
import { GroupNumber } from './entities/group-number.entity';
import { Household } from './entities/household.entity';
import { ServiceProviderUser } from './entities/service-provider-user.entity';
import { ServiceProvider } from './entities/service-provider.entity';
import { UserAnswer } from './entities/user-answer.entity';
import { UserAttribute } from './entities/user-attribute.entity';
import { UserCourse } from './entities/user-course.entity';
import { UserEducationalBackground } from './entities/user-educational-backgrund.entity';
import { UserEmail } from './entities/user-email.entity';
import { UserLinkObjectType } from './entities/user-link-object-type.entity';
import { UserLinkStatus } from './entities/user-link-status.entity';
import { UserLinkType } from './entities/user-link-type.entity';
import { UserLink } from './entities/user-link.entity';
import { UserNote } from './entities/user-note.entity';
import { UserOnboarding } from './entities/user-onboarding.entity';
import { UserPayment } from './entities/user-payment.entity';
import { UserPhone } from './entities/user-phone.entity';
import { UserQuestion } from './entities/user-question.entity';
import { UserRelationshipType } from './entities/user-relationship-type.entity';
import { UserRole } from './entities/user-role.entity';
import { UserRoleType } from './entities/user-role-type.entity';
import { UserType } from './entities/user-type.entity';
import { User } from './entities/user.entity';
import { UserCreatedListener } from './listeners/user-created.listener';
import { HouseholdService } from './services/household/household.service';
import { OnboardingService } from './services/onboarding/onboarding.service';
import { UserAnswerService } from './services/user-answer/user-answer.service';
import { UserLinkTypeService } from './services/user-link-type/user-link-type.service';
import { UserLinkService } from './services/user-link/user-link.service';
import { UserNoteService } from './services/user-note/user-note.service';
import { UserPaymentService } from './services/user-payment/user-payment.service';
import { UserQuestionService } from './services/user-question/user-question.service';
import { UserTypeService } from './services/user-type/user-type.service';
import { CoachService } from './services/user/coach/coach.service';
import { StudentService } from './services/user/student/student.service';
import { UserContext } from './services/user/user-context.service';
import { UserGuardianService } from './services/user/user-guardian.service';
import { UserService } from './services/user/user.service';
import { ParentService } from './services/user/parent/parent.service';
import { ParentController } from './controllers/parent/parent.controller';
import { EmailModule } from '../emails/email.module';
import { UserAttributeController } from './controllers/attribute/attribute.controller';
import { AttributeService } from './services/attribute/attribute.service';
import { AdminUserAttributeController } from './controllers/student/user-attribute.controller';
import { UserAttributeService } from './services/user-attribute/user-attribute.service';
import { UserPaymentAdminService } from './services/user-payment/user-payment-admin.service';
import { PasswordPolicyModule } from '../password-policies/password-policy.module';
import { AdminUserService } from './services/user/admin-user.service';
import { AdminUserController } from './controllers/user/admin-user.controller';
import { ViralLoopsModule } from '../viral-loops/viral-loops.module';
import { TimezoneService } from '../common/services/timezone.service';
import { TimeZone } from '../common/entities/timezone.entity';
import { UserGlobalController } from './controllers/user/user-global.controller';
import { LetterlyAdministratorUserController } from './controllers/user/letterly-administrator-user.controller';
import { UserRoleTypeService } from './services/user-role-type/user-role-type.service';
import { DefaultsModule } from '../defaults/defaults.module';
import { UserClassCoach } from './entities/user-class-coach.entity';
import { UserClassCoachService } from './services/user-class-coach/user-class-coach.service';
import { CoachResolverService } from './services/coach-resolver/coach-resolver.service';
import { AssignmentsModule } from '../assignments/assignment.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserType,
      GroupNumber,
      ServiceProvider,
      ServiceProviderUser,
      User,
      UserEducationalBackground,
      UserEmail,
      UserLink,
      UserLinkObjectType,
      UserLinkStatus,
      UserLinkType,
      UserNote,
      UserOnboarding,
      UserPhone,
      UserRelationshipType,
      AttributeDataType,
      Attribute,
      UserAttribute,
      UserPayment,
      UserCourse,
      Household,
      UserQuestion,
      UserAnswer,
      UserRole,
      UserRoleType,
      TimeZone,
      UserClassCoach,
    ]),
    ViralLoopsModule,
    forwardRef(() => DefaultsModule),
    forwardRef(() => ClassesModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => LanguagesModule),
    forwardRef(() => DocumentsModule),
    forwardRef(() => EmailModule),
    forwardRef(() => PasswordPolicyModule),
    ConfigModule,
    forwardRef(() => OrganizationsModule),
    ProgramsModule,
    forwardRef(() => PaymentsModule),
  ],
  controllers: [
    UserController,
    UserGlobalController,
    UserTypeController,
    MyStudentController,
    OnboardingController,
    AdminCoachController,
    AdminStudentNotesController,
    AdminUserAttributeController,
    AdminStudentController,
    UserCourseController,
    UserPaymentController,
    ParentController,
    UserAttributeController,
    AdminUserController,
    LetterlyAdministratorUserController,
  ],
  providers: [
    OrganizationContext,
    UserService,
    UserTypeService,
    UserContext,
    UserCreatedListener,
    UserLinkService,
    UserPaymentService,
    UserCourseService,
    UserPaymentAdminService,
    HouseholdService,
    UserGuardianService,
    UserLinkTypeService,
    OnboardingService,
    UserQuestionService,
    UserAnswerService,
    CoachService,
    StudentService,
    UserNoteService,
    UserAttributeService,
    ParentService,
    AttributeService,
    AdminUserService,
    TimezoneService,
    UserRoleTypeService,
    UserClassCoachService,
    CoachResolverService,
  ],
  exports: [
    UserService,
    UserGuardianService,
    UserPaymentAdminService,
    UserTypeService,
    UserContext,
    UserLinkTypeService,
    UserLinkService,
    OnboardingService,
    UserQuestionService,
    UserAnswerService,
    CoachService,
    UserNoteService,
    UserPaymentService,
    UserCourseService,
    ParentService,
    AttributeService,
    UserAttributeService,
    TypeOrmModule.forFeature([AttributeDataType]),
    AdminUserService,
    CoachService,
    StudentService,
    HouseholdService,
    UserRoleTypeService,
    UserClassCoachService,
    CoachResolverService,
  ],
})
export class UserModule {}
