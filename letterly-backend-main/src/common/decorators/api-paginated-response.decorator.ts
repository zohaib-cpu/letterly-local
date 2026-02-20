import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from '@nestjs/swagger';
import { AssignmentOverallStatusTypeDto } from '../../assignments/dto/assignment/assignment-overall-status-type.dto';
import { AssignmentStatusDto } from '../../assignments/dto/assignment/assignment-status.dto';
import { AssignmentDto } from '../../assignments/dto/assignment/assignment.dto';
import { SubmissionStatusTypeDto } from '../../assignments/dto/submission/submission-status-type.dto';
import { GlobalTokenLoginDto } from '../../auth/dto/global-access-code-login.dto';
import { BookmarkTypeDto } from '../../bookmarks/dto/bookmark-type/bookmark-type.dto';
import { ClassTopicDto } from '../../classes/dto/class-topic/class-topic.dto';
import { CreateClassTopicDto } from '../../classes/dto/class-topic/create-class-topic.dto';
import { UpdateClassTopicDto } from '../../classes/dto/class-topic/update-class-topic.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { PublicationTypeDto } from '../../classes/dto/publication-type.dto';
import { StudentClassStatusDto } from '../../classes/dto/student-class-status/student-class-status.dto';
import { StudentLessonStatusDto } from '../../classes/dto/student-lesson-status/student-lesson-status.dto';
import { StudentProgressDto } from '../../classes/dto/student-progress/student-progress.dto';
import { CreateTopicDto } from '../../classes/dto/topic/create-topic.dto';
import { TopicDto } from '../../classes/dto/topic/topic.dto';
import { UpdateTopicDto } from '../../classes/dto/topic/update-topic.dto';
import { StudentDashboardDto } from '../../dashboard/dto/student-dashboard.dto';
import { DocumentLinkStatusTypeDto } from '../../documents/dto/document-link-status-type/document-link-status-type.dto';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { EmailDto } from '../../emails/dto/email.dto';
import { EventDto } from '../../events/dto/event.dto';
import { LanguageDto } from '../../languages/dto/language/language.dto';
import { ConfigurationDto } from '../../organizations/dto/configuration/configuration.dto';
import { UpdateConfigurationDto } from '../../organizations/dto/configuration/update-configuration.dto';
import { OrganizationCategoryDto } from '../../organizations/dto/organization-category/organization-category.dto';
import { CreateOrganizationDto } from '../../organizations/dto/organization/create-organization.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UpdateOrganizationAdminDto } from '../../organizations/dto/organization/update-organization-admin.dto';
import { UpdateOrganizationLetterlyAdminDto } from '../../organizations/dto/organization/update-organization-letterly-admin.dto';
import { AdminPaymentDto } from '../../payments/dto/admin-payment.dto';
import { AdminUpdatedPaymentDto } from '../../payments/dto/admin-updated-payment.dto';
import { PromoCodeExtendedDto } from '../../payments/dto/promo-code-extended.dto';
import { ClassCourseDto } from '../../programs/dto/class-course.dto';
import { CourseDto } from '../../programs/dto/course/course.dto';
import { SearchResultDto } from '../../search/dto/search-result.dto';
import { AdminCreateUserDto } from '../../user/dto/admin-create-user.dto';
import { AdminFetchUserDto } from '../../user/dto/admin-fetch-user.dto';
import { AdminUpdateUserDto } from '../../user/dto/admin-update-user.dto';
import { AdminUserDto } from '../../user/dto/admin-user.dto';
import { AttributeDataTypeDto } from '../../user/dto/attribute/attribute-data-type.dto';
import { AttributeDto } from '../../user/dto/attribute/attribute.dto';
import { AdminCoachStudentDto } from '../../user/dto/coach/coach-student.dto';
import { CreateUserDto } from '../../user/dto/create-user.dto';
import { GetUserDto } from '../../user/dto/get-user.dto';
import { MyChildrenDto } from '../../user/dto/my-children.dto';
import { MyStudentsDto } from '../../user/dto/my-students.dto';
import { UserQuestionDto } from '../../user/dto/onboarding/user-question.dto';
import { PendingRelationDto } from '../../user/dto/pending-relation.dto';
import { SimpleUserDto } from '../../user/dto/simple-user.dto';
import { StudentIdDto } from '../../user/dto/student-id.dto';
import { StudentNotesFetchDto } from '../../user/dto/student/student-notes-fetch.dto';
import { AdminStudentDto } from '../../user/dto/student/student.dto';
import { UpdateUserDto } from '../../user/dto/update-user.dto';
import { DeleteUserAttributeDto } from '../../user/dto/user-attribute/delete-user-attribute.dto';
import { UserAttributeSearchDto } from '../../user/dto/user-attribute/user-attribute-search.dto';
import { UserAttributeDto } from '../../user/dto/user-attribute/user-attribute.dto';
import { UserLinkStatusDto } from '../../user/dto/user-link-status.dto';
import { UserNoteDto } from '../../user/dto/user-note.dto';
import { UserTypeDto } from '../../user/dto/user-type.dto';
import { UserDto } from '../../user/dto/user.dto';
import { CityDto } from '../dto/city.dto';
import { ColorBandDto } from '../dto/color-band.dto';
import { CountryDto } from '../dto/country.dto';
import { PageDto } from '../dto/page.dto';
import { PostalCodeDto } from '../dto/postal-code.dto';
import { StateProvinceDto } from '../dto/state-province.dto';
import { StatusDto } from '../dto/status.dto';
import { TimeZoneDto } from '../dto/timezone.dto';
export const ApiPaginatedResponse = <TModel extends Type<any>>(
  model: TModel,
) => {
  return applyDecorators(
    ApiExtraModels(
      PageDto,
      CountryDto,
      StateProvinceDto,
      CityDto,
      PostalCodeDto,
      ColorBandDto,
      CreateOrganizationDto,
      UpdateOrganizationLetterlyAdminDto,
      UpdateOrganizationAdminDto,
      OrganizationDto,
      OrganizationCategoryDto,
      ConfigurationDto,
      UpdateConfigurationDto,
      ClassTopicDto,
      CreateClassTopicDto,
      UpdateClassTopicDto,
      PublicationTypeDto,
      TopicDto,
      CreateTopicDto,
      UpdateTopicDto,
      LanguageDto,
      UserTypeDto,
      UserDto,
      GetUserDto,
      UpdateUserDto,
      CreateUserDto,
      GlobalTokenLoginDto,
      ClassDto,
      ClassTopicDto,
      BookmarkTypeDto,
      AssignmentDto,
      AssignmentStatusDto,
      AssignmentOverallStatusTypeDto,
      SubmissionStatusTypeDto,
      StudentClassStatusDto,
      StudentProgressDto,
      StudentLessonStatusDto,
      DocumentDto,
      DocumentLinkStatusTypeDto,
      EventDto,
      EmailDto,
      SimpleUserDto,
      StudentDashboardDto,
      MyStudentsDto,
      SearchResultDto,
      UserNoteDto,
      AdminStudentDto,
      UserLinkStatusDto,
      StudentNotesFetchDto,
      PendingRelationDto,
      MyChildrenDto,
      StatusDto,
      UserQuestionDto,
      PromoCodeExtendedDto,
      AdminPaymentDto,
      AttributeDto,
      AttributeDataTypeDto,
      UserAttributeDto,
      UserAttributeSearchDto,
      DeleteUserAttributeDto,
      AdminUserDto,
      AdminUpdateUserDto,
      AdminCreateUserDto,
      AdminFetchUserDto,
      StudentIdDto,
      ClassCourseDto,
      CourseDto,
      TimeZoneDto,
      AdminCoachStudentDto,
      AdminUpdatedPaymentDto,
    ),
    ApiOkResponse({
      description: 'Successfully received model list',
      schema: {
        allOf: [
          { $ref: getSchemaPath(PageDto) },
          {
            properties: {
              data: {
                type: 'array',
                items: { $ref: getSchemaPath(model) },
              },
            },
          },
        ],
      },
    }),
  );
};
