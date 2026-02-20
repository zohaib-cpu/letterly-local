// @ts-nocheck
/* eslint-disable */
/* tslint:disable */
export enum CLASS_TOPIC_SORT_TYPE {
  Order = "order",
  Title = "title",
  CreatedAt = "createdAt",
}

export enum CLASS_SORT_TYPE {
  Order = "order",
  ClassName = "className",
  CreatedAt = "createdAt",
  StartAt = "startAt",
}

export enum ASSIGNMENT_SORT_TYPE {
  Order = "order",
  AssignmentName = "assignmentName",
  CreatedAt = "createdAt",
  DueDate = "dueDate",
}

/** The type of field for the question */
export enum USER_QUESTION_FIELD_TYPE {
  Text = "text",
  Multiselect = "multiselect",
}

export interface SspProgramDto {
  /**
   * The unique identifier of the program
   * @example 1
   */
  id: number;
  /**
   * The name of the program
   * @example "Web Development Bootcamp"
   */
  programName: string;
  /**
   * The cost of the program in USD
   * @example 999.99
   */
  costUSD: number;
  /**
   * Whether the program is a subscription
   * @example true
   */
  subscription: boolean;
  /**
   * The start date of the subscription
   * @format date-time
   * @example "2023-01-01T00:00:00.000Z"
   */
  subscriptionFrom: string;
  /**
   * The end date of the subscription
   * @format date-time
   * @example "2023-01-01T00:00:00.000Z"
   */
  subscriptionTo: string;
  /**
   * The order of the program
   * @example 1
   */
  order: number;
}

export interface MuxVideoDto {
  id: string;
  playback: string;
  thumbnail: string;
}

export interface DocumentAccessPermissionDto {
  id: number;
  code: string;
  documentAccessPermissionName: string;
}

export interface FileExtensionDto {
  id: number;
  code: string;
  fileExtension: string;
}

export interface LanguageDto {
  id: number;
  code: string;
  languageName: string;
  languageCode: string;
  applicationSupportsLanguage: boolean;
}

export interface DocumentTypeDto {
  id: number;
  code: string;
  documentTypeName: string;
  contentDisposition: string;
  icon: string;
  fileExtensions: FileExtensionDto[];
  language: LanguageDto;
}

export interface DocumentDto {
  id: number;
  published: boolean;
  picture?: number;
  title: string;
  documentMimeType: string;
  documentUrl: string;
  muxVideo: MuxVideoDto;
  documentAccessPermission: DocumentAccessPermissionDto;
  documentType: DocumentTypeDto;
  isDownloadable: boolean;
}

export interface SspCourseDto {
  /**
   * The unique identifier of the course
   * @example 1
   */
  id: number;
  /**
   * The name of the course
   * @example "Course Name"
   */
  courseName: string;
  /**
   * The sub name of the course
   * @example "Course Sub Name"
   */
  courseSubName?: string;
  /** @default 4 */
  classSelector: 1 | 2 | 3 | 4 | 5;
  classSelectorName: string;
  /**
   * The cost of the course
   * @example 100
   */
  costUSD: number;
  /** The subscription of the course */
  subscription: boolean;
  /**
   * The subscription from of the course
   * @format date-time
   */
  subscriptionFrom: string;
  /**
   * The subscription to of the course
   * @format date-time
   */
  subscriptionTo: string;
  /** The order of the course */
  order: number;
  /** The large picture of the course */
  largePicture?: DocumentDto;
}

export interface SppClassTypeDto {
  id: number;
  classType: string;
}

export interface SspClassDto {
  /**
   * The unique identifier of the class
   * @example 1
   */
  id: number;
  /**
   * The name of the class
   * @example "Web Development Bootcamp"
   */
  className: string;
  /**
   * The description of the class
   * @example "This is a description of the class"
   */
  description: string;
  /** The type of the class */
  classType: SppClassTypeDto;
  /**
   * The start date of the class
   * @format date-time
   * @example "2023-01-01T00:00:00.000Z"
   */
  startAt: string;
  /**
   * The end date of the class
   * @format date-time
   * @example "2023-01-01T00:00:00.000Z"
   */
  endAt: string;
  /**
   * The duration of the class (weeks)
   * @example 10
   */
  duration: number;
}

export interface SppStudentEnrollDto {
  studentId: number;
  courseId: number;
  classIds: number[];
  /**
   * The organization ID
   * @example 1
   */
  organizationId: number;
  /**
   * The parent ID
   * @example 1
   */
  parentId: number;
  /**
   * The payment ID
   * @example "pi_1234567890"
   */
  paymentId: string;
}

export interface StatusDto {
  status: boolean;
  /** This is generic field (can be used for any additional information) */
  details?: object;
}

export interface SspCreateUserDto {
  firstName: string;
  lastName: string;
  userEmail: string;
  userPhone: string;
  /** @default 1 */
  userTypeId: 4 | 1;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth: string;
  /**
   * The password of the user
   * @example "password"
   */
  password: string;
  /**
   * The organization id
   * @example 1
   */
  organizationId: number;
  /**
   * Accept terms and conditions
   * @example false
   */
  acceptTerms: boolean;
}

export interface UserEmailDto {
  id: number;
  email: string;
  validated: boolean;
}

export interface SspUserDto {
  id: number;
  firstName: string;
  lastName: string;
  userEmail: UserEmailDto;
}

export interface OrganizationColorsDto {
  /**
   * Body color
   * @default "#f4f2f880"
   */
  body?: string;
  /**
   * Primary color
   * @default "#c900a1"
   */
  primary?: string;
  /**
   * Secondary color
   * @default "#4a3aff"
   */
  secondary?: string;
  /**
   * Gray 500 color
   * @default "#6b7280"
   */
  gray500?: string;
  /**
   * Gradient main start color
   * @default "#ed39cb"
   */
  gradientMainStart?: string;
  /**
   * Gradient main end color
   * @default "#007bff"
   */
  gradientMainEnd?: string;
}

export interface CreateOrganizationDto {
  organizationName: string;
  organizationShortName: string;
  organizationCategoryId: number;
  /** @format binary */
  logo?: File;
  /** @format binary */
  favicon?: File;
  /** @format binary */
  banner?: File;
  /** @default true */
  meetingPortal: boolean;
  pointOfContactName: string;
  pointOfContactPhoneNumber: string;
  pointOfContactEmailAddress: string;
  colors?: OrganizationColorsDto;
  notes?: string;
  css?: string;
  /** The robots.txt to update */
  robotsTxt?: string;
  /** @default true */
  active: boolean;
  /** @default false */
  isTemplate: boolean;
  rubricNameId?: number;
  cloneFromOrganizationId?: number;
  videoMaxFileSize?: number;
  documentMaxFileSize?: number;
  openAiKey?: string;
  wordpressApiEnabled?: boolean;
  wordpressApiKey?: string;
  wordpressApiUrl?: string;
  wordpressInApiKey?: string;
  stripeSecretKey?: string;
  stripeWebhookSecret?: string;
  /** @format uri */
  frontendUrl?: string;
}

export interface OrganizationCategoryDto {
  id: number;
  code: string;
  organizationCategoryName: string;
}

export interface ConfigurationDto {
  id: number;
  code: string;
  configuration: object;
}

export interface DocumentBucketDto {
  id: number;
  bucketName: string;
  bucketId: string;
}

export interface RubricNameOwnerDto {
  id: number;
  name: string;
  type: "assignment" | "class" | "lesson" | "organization";
}

export interface RubricNameDto {
  id: number;
  rubricName: string;
  order: number;
  owners?: RubricNameOwnerDto[];
}

export interface PaymentProcessorDto {
  id: number;
  paymentProcessorName: string;
  secretKey: string;
  webhookSecret: string;
}

export interface OrganizationDto {
  id: number;
  organizationName: string;
  organizationShortName: string;
  meetingPortal: boolean;
  pointOfContactName: string;
  pointOfContactPhoneNumber: string;
  pointOfContactEmailAddress: string;
  colors?: OrganizationColorsDto;
  notes?: string;
  css?: string;
  active: boolean;
  order: number;
  organizationCategory: OrganizationCategoryDto;
  logo?: DocumentDto;
  favicon?: DocumentDto;
  banner?: DocumentDto;
  isTemplate: boolean;
  configuration: ConfigurationDto;
  documentBucket: DocumentBucketDto;
  rubricName: RubricNameDto;
  studentCount?: number;
  coachCount?: number;
  videoMaxFileSize?: number;
  documentMaxFileSize?: number;
  openAiKey?: string;
  wordpressApiEnabled?: boolean;
  wordpressApiKey?: string;
  wordpressApiUrl?: string;
  wordpressInApiKey?: string;
  paymentProcessor?: PaymentProcessorDto;
  frontendUrl?: string;
  robotsTxt?: string;
}

export interface PageMetaDto {
  page: number;
  take: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface PageDto {
  data: any[][];
  meta: PageMetaDto;
}

export interface CountryDto {
  id: number;
  code: string;
  countryName: string;
  countryCode: string;
}

export interface StateProvinceDto {
  id: number;
  code: string;
  stateName: string;
}

export interface CityDto {
  id: number;
  code: string;
  cityName: string;
}

export interface PostalCodeDto {
  id: number;
  code: string;
  postalCode: string;
}

export interface ColorBandDto {
  id: number;
  code: string;
  textColor: string;
  boxColor: string;
  from: number;
  to: number;
  number: number;
}

export interface UpdateOrganizationLetterlyAdminDto {
  organizationName?: string;
  organizationShortName?: string;
  organizationCategoryId?: number;
  /** @format binary */
  logo?: File;
  /** @format binary */
  favicon?: File;
  /** @format binary */
  banner?: File;
  /** @default true */
  meetingPortal?: boolean;
  pointOfContactName?: string;
  pointOfContactPhoneNumber?: string;
  pointOfContactEmailAddress?: string;
  colors?: OrganizationColorsDto;
  notes?: string;
  css?: string;
  /** The robots.txt to update */
  robotsTxt?: string;
  /** @default true */
  active?: boolean;
  /** @default false */
  isTemplate?: boolean;
  rubricNameId?: number;
  videoMaxFileSize?: number;
  documentMaxFileSize?: number;
  openAiKey?: string;
  wordpressApiEnabled?: boolean;
  wordpressApiKey?: string;
  wordpressApiUrl?: string;
  wordpressInApiKey?: string;
  stripeSecretKey?: string;
  stripeWebhookSecret?: string;
  /** @format uri */
  frontendUrl?: string;
  /** The IDs of the files to remove */
  filesToRemove?: number[];
}

export interface UpdateOrganizationAdminDto {
  organizationName?: string;
  organizationShortName?: string;
  /** @format binary */
  logo?: File;
  /** @format binary */
  favicon?: File;
  /** @format binary */
  banner?: File;
  /** @default true */
  meetingPortal?: boolean;
  pointOfContactName?: string;
  pointOfContactPhoneNumber?: string;
  pointOfContactEmailAddress?: string;
  colors?: OrganizationColorsDto;
  notes?: string;
  css?: string;
  /** The robots.txt to update */
  robotsTxt?: string;
  rubricNameId?: number;
  openAiKey?: string;
  wordpressApiEnabled?: boolean;
  wordpressApiKey?: string;
  wordpressApiUrl?: string;
  wordpressInApiKey?: string;
  stripeSecretKey?: string;
  stripeWebhookSecret?: string;
  /** @format uri */
  frontendUrl?: string;
  /** The IDs of the files to remove */
  filesToRemove?: number[];
}

export interface UpdateConfigurationDto {
  code?: string;
  configuration?: object;
}

export interface ClassTypeDto {
  id: number;
  classType: string;
}

export interface CoachDto {
  id: number;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  fullUserName: string;
  bioDescription?: string | null;
  /** Profile picture (direct url) */
  profilePicture?: string | null;
}

export interface SimpleUserDto {
  id: number;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  fullUserName: string;
  /** User email address */
  email: string;
  /** Assigned coach name */
  coachName?: string;
}

export interface SimpleClassCourseDto {
  id: number;
  /** Simplified course information */
  course: {
    id?: number;
    courseName?: string;
    subscription?: boolean;
    program?: {
      id?: number;
      programName?: string;
      subscription?: boolean;
    };
  };
  /** Simplified class information */
  class: {
    id?: number;
    className?: string;
  };
}

export interface BootcampCourseDto {
  id: number;
  courseName: string;
  costUSD: number;
}

export interface ClassDto {
  id: number;
  className: string;
  description?: string;
  classOverview?: string | null;
  whatYoullLearn?: string[] | null;
  classType: ClassTypeDto;
  smallPicture: DocumentDto;
  largePicture: DocumentDto;
  iconPicture: DocumentDto;
  /** @format date-time */
  startAt: string;
  /** @format date-time */
  endAt: string;
  duration: number;
  closed: boolean;
  active: boolean;
  /** Bookmark ID */
  bookmarkId: number;
  documents: DocumentDto[];
  coach: CoachDto;
  /** Students in the class (available only for coach) */
  students: SimpleUserDto[];
  studentsCount?: number;
  coursesCount?: number;
  classCourses?: SimpleClassCourseDto[];
  topicsCount?: number;
  coachesCount?: number;
  /** All coaches assigned to this class */
  coaches?: CoachDto[];
  archived?: boolean;
  order: number;
  classTopics?: any[][];
  rubricName?: RubricNameDto;
  /** @format date-time */
  createdAt: string;
  isTemplate: boolean;
  purchasable: boolean;
  /** Whether class belongs to a subscription program */
  isSubscriptionProgram: boolean;
  relatedBootcampCourse?: BootcampCourseDto | null;
  /** Custom text to display in banner byline area (for bootcamp classes) */
  bylineText?: string | null;
}

export interface TopicDto {
  id: number;
  topicName: string;
}

export interface PublicationTypeDto {
  id: number;
  publicationType: string;
}

export interface ClassTopicDto {
  id: number;
  class: ClassDto;
  topic: TopicDto;
  coach: CoachDto;
  image?: DocumentDto;
  description?: string;
  title: string;
  publicationType?: PublicationTypeDto;
  averageGrade: number;
  /** @format date-time */
  averageGradeTime: string;
  active: boolean;
  closed: boolean;
  archive: boolean;
  /** @format date-time */
  archivedAt?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  /** Bookmark ID */
  bookmarkId: number;
  order?: number;
  documents: DocumentDto[];
  rubricName?: RubricNameDto;
  /** Whether class topic belongs to a subscription program */
  isSubscriptionProgram: boolean;
}

export interface CreateClassTopicDto {
  classId: number;
  coachId?: number | null;
  /** @format binary */
  image?: File;
  classTopicCoachFiles?: File[] | null;
  classTopicStudentFiles?: File[] | null;
  description?: string;
  title: string;
  publicationTypeId: number;
  /** @default false */
  active: boolean;
  /** @default false */
  closed?: boolean;
  /** @default false */
  archive?: boolean;
  /** @default 0 */
  order?: number;
  rubricNameId?: number | null;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classTopicCoachFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classTopicStudentFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
}

export interface UpdateClassTopicDto {
  classId?: number;
  coachId?: number | null;
  /** @format binary */
  image?: File;
  classTopicCoachFiles?: File[] | null;
  classTopicStudentFiles?: File[] | null;
  description?: string;
  title?: string;
  publicationTypeId?: number;
  /** @default false */
  active?: boolean;
  /** @default false */
  closed?: boolean;
  /** @default false */
  archive?: boolean;
  /** @default 0 */
  order?: number;
  rubricNameId?: number | null;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classTopicCoachFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classTopicStudentFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /** The IDs of the files to remove */
  filesToRemove?: number[];
  /**
   * Object with document IDs as keys and order positions as values
   * @example {"1":1,"2":2}
   */
  reorderFiles?: Record<string, number>;
}

export interface CreateTopicDto {
  topicName: string;
}

export interface UpdateTopicDto {
  topicName?: string;
}

export interface UserTypeDto {
  id: number;
  code: string;
  userType: string;
}

export type UserType = object;

export interface UserPhoneDto {
  id: number;
  phoneNumber: string;
  validated: boolean;
}

export type GroupNumber = object;

export type UserLinkStatus = object;

export interface HouseholdDto {
  id: number;
  householdName: string;
}

export interface UserRelationshipTypeDto {
  id: number;
  code: string;
  relationshipType: string;
  description: string;
}

export interface UserLinkTypeDto {
  id: number;
  code: string;
  userLinkType: string;
  relationshipType: UserRelationshipTypeDto;
  householdMember: boolean;
  description: string;
}

export interface UserGuardianDto {
  id: number;
  platformId: number;
  userType: UserTypeDto;
  firstName: string;
  lastName: string;
  fullUserName: string;
  address1: string;
  address2?: string | null;
  city: CityDto;
  country: CountryDto;
  stateProvince: StateProvinceDto;
  postalCode: PostalCodeDto;
  userEmail: UserEmailDto;
  userPhone: UserPhoneDto;
  household?: HouseholdDto | null;
  userLinkType: UserLinkTypeDto;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface BasicUserDto {
  id: number;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  fullUserName: string;
}

export interface AttributeDataTypeDto {
  id: number;
  code: string;
  dataTypeName: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface AttributeDto {
  id: number;
  code: string;
  organization: OrganizationDto;
  attributeDataType: AttributeDataTypeDto;
  attributeName: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface UserAttributeDto {
  id: number;
  organization: OrganizationDto;
  user: BasicUserDto;
  attribute: AttributeDto;
  value: string;
}

export interface UserEducationalBackgroundDto {
  id: number;
  educationalSchool: string;
  graduationYear: number;
  ageResources?: string;
}

export interface AdminCoachDto {
  id: number;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  fullUserName: string;
  address1: string;
  address2?: string | null;
  city: CityDto;
  country: CountryDto;
  stateProvince: StateProvinceDto;
  postalCode: PostalCodeDto;
  userEmail: UserEmailDto;
  userPhone: UserPhoneDto;
  classes: ClassDto[];
  classTopics: ClassTopicDto[];
  /** @format date-time */
  dateOfBirth: string;
  userEducationalBackground: UserEducationalBackgroundDto[];
  organization: OrganizationDto;
  active: boolean;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface UserNoteDto {
  id: number;
  title: string;
  note: string;
  author: AdminCoachDto;
  /** @format date-time */
  createdAt: string;
}

export interface UserDto {
  id: number;
  platformId: number;
  cognitoId: string;
  cognitoUsername: string;
  userType: UserType;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  fullUserName: string;
  address1: string;
  address2?: string | null;
  city: CityDto;
  country: CountryDto;
  stateProvince: StateProvinceDto;
  postalCode: PostalCodeDto;
  sameAsBillingAddress: boolean;
  billingAddress1: string;
  billingAddress2?: string | null;
  billingCity: CityDto;
  billingCountry: CountryDto;
  billingStateProvince: StateProvinceDto;
  billingPostalCode: PostalCodeDto;
  userEmail: UserEmailDto;
  /** @default null */
  emailPendingVerification: boolean | null;
  userPhone: UserPhoneDto;
  /** @default null */
  phonePendingVerification: boolean | null;
  /** @format date-time */
  dateOfBirth?: string | null;
  /** @format date-time */
  termsAcceptedAt?: string | null;
  /** @format date-time */
  smsAcceptedAt?: string | null;
  age?: number | null;
  groupNumber: GroupNumber;
  login?: string | null;
  hashedPassword: string;
  /** @format date-time */
  passwordExpiration: string;
  passwordReset: string;
  globalToken?: string | null;
  bioDescription?: string | null;
  bioPicture?: DocumentDto | null;
  tutoringClassAssigned?: boolean | null;
  active: boolean;
  userLinkStatus: UserLinkStatus;
  primaryContactUser?: UserDto | null;
  household?: HouseholdDto | null;
  guardians?: UserGuardianDto[] | null;
  isSSO?: boolean | null;
  googleUserId?: string | null;
  /** @default false */
  isFirstLogin?: boolean;
  allowedDocumentTypes: DocumentTypeDto[];
  /** @default false */
  copyAddressFromParent?: boolean;
  userAttributes?: UserAttributeDto[] | null;
  userNotes?: UserNoteDto[] | null;
  viralLoopsReferrer?: string | null;
  viralLoopsReferralCode?: string | null;
  /** @default false */
  viralLoopsInvited?: boolean;
  /** @default false */
  viralLoopsPurchaser?: boolean;
  /** @default false */
  isPasswordExpired: boolean;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface GetUserDto {
  id?: number;
  platformId?: number;
  cognitoId?: string;
  cognitoUsername?: string;
  userType?: UserType;
  firstName?: string;
  middleName?: string | null;
  lastName?: string;
  suffix?: string;
  fullUserName?: string;
  address1?: string;
  address2?: string | null;
  city?: CityDto;
  country?: CountryDto;
  stateProvince?: StateProvinceDto;
  postalCode?: PostalCodeDto;
  sameAsBillingAddress?: boolean;
  billingAddress1?: string;
  billingAddress2?: string | null;
  billingCity?: CityDto;
  billingCountry?: CountryDto;
  billingStateProvince?: StateProvinceDto;
  billingPostalCode?: PostalCodeDto;
  userEmail?: UserEmailDto;
  /** @default null */
  emailPendingVerification?: boolean | null;
  userPhone?: UserPhoneDto;
  /** @default null */
  phonePendingVerification?: boolean | null;
  /** @format date-time */
  dateOfBirth?: string | null;
  /** @format date-time */
  termsAcceptedAt?: string | null;
  /** @format date-time */
  smsAcceptedAt?: string | null;
  age?: number | null;
  groupNumber?: GroupNumber;
  login?: string | null;
  hashedPassword?: string;
  /** @format date-time */
  passwordExpiration?: string;
  passwordReset?: string;
  globalToken?: string | null;
  bioDescription?: string | null;
  bioPicture?: DocumentDto | null;
  tutoringClassAssigned?: boolean | null;
  active?: boolean;
  userLinkStatus?: UserLinkStatus;
  primaryContactUser?: UserDto | null;
  household?: HouseholdDto | null;
  guardians?: UserGuardianDto[] | null;
  isSSO?: boolean | null;
  googleUserId?: string | null;
  /** @default false */
  isFirstLogin?: boolean;
  allowedDocumentTypes?: DocumentTypeDto[];
  /** @default false */
  copyAddressFromParent?: boolean;
  userAttributes?: UserAttributeDto[] | null;
  userNotes?: UserNoteDto[] | null;
  viralLoopsReferrer?: string | null;
  viralLoopsReferralCode?: string | null;
  /** @default false */
  viralLoopsInvited?: boolean;
  /** @default false */
  viralLoopsPurchaser?: boolean;
  /** @default false */
  isPasswordExpired?: boolean;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
}

export interface UpdateUserDto {
  firstName?: string;
  middleName?: string | null;
  lastName?: string;
  suffix?: string;
  address1?: string;
  address2?: string | null;
  city?: number;
  country?: number;
  stateProvince?: number;
  postalCode?: number;
  sameAsBillingAddress?: boolean;
  billingAddress1?: string;
  billingAddress2?: string;
  billingCity?: number;
  billingCountry?: number;
  billingStateProvince?: number;
  billingPostalCode?: number;
  /**
   * Date of birth in YYYY-MM-DD format
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  dateOfBirth?: string | null;
  bioDescription?: string;
  groupNumber?: number;
}

export interface CreateUserDto {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  address1: string;
  address2?: string | null;
  city: number;
  country: number;
  stateProvince: number;
  postalCode: number;
  sameAsBillingAddress: boolean;
  billingAddress1: string;
  billingAddress2: string;
  billingCity: number;
  billingCountry: number;
  billingStateProvince: number;
  billingPostalCode: number;
  /**
   * Date of birth in YYYY-MM-DD format
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  dateOfBirth?: string | null;
  bioDescription: string;
  groupNumber: number;
}

export interface GlobalTokenLoginDto {
  /** @default "super-turbo-tajny-secret" */
  code: string;
}

export interface BookmarkTypeDto {
  id: number;
  code: string;
  bookmarkType: string;
}

export interface AssignmentTypeDto {
  id: number;
  code: string;
  assignmentType: string;
  requireSubmission: boolean;
}

export interface AssignmentClassificationDto {
  id: number;
  code: string;
  assignmentType: string;
}

export interface ReadingDifficultyLevelDto {
  id: number;
  level: number;
  description: string;
}

export interface RubricTypeDto {
  id: number;
  rubricName: RubricNameDto;
  code: string;
  maxGrade: number;
  totalGrade: boolean;
  rubricType: string;
  order: number;
}

export interface AssignmentOverallStatusTypeDto {
  id: number;
  assignmentOverallStatus: string;
  textColor: string;
  boxColor: string;
  displayText: string;
}

export interface SubmissionStatusTypeDto {
  id: number;
  submissionStatusTypeName: string;
  textColor: string;
  boxColor: string;
}

export interface KnowledgePointClassificationDto {
  id: number;
  code: string;
  knowledgePointClassificationName: string;
  order: number;
}

export interface KnowledgePointDto {
  id: number;
  code: string;
  knowledgePointClassification: KnowledgePointClassificationDto;
  knowledgePointName: string;
  order: number;
}

export interface FeedbackTypeDto {
  id: number;
  code: string;
  feedbackType: string;
}

export interface FeedbackKnowledgePointSourceDto {
  id: number;
  code: string;
  feedbackKnowledgePointSource: string;
}

export interface FeedbackKnowledgePointDto {
  id: number;
  knowledgePoint: KnowledgePointDto;
  feedbackType: FeedbackTypeDto;
  feedbackKnowledgePointSource: FeedbackKnowledgePointSourceDto;
  feedback: string;
  sequenceOfText: string;
  paragraphNumber: number;
  grade: number;
}

export interface FeedbackGradeDto {
  id: number;
  rubricType: RubricTypeDto;
  grade: number;
  order: number;
}

export interface SubmissionDto {
  id: number;
  student: number;
  submissionType: number;
  submissionStatusType: number;
  autosaveContent?: string;
  /** @format date-time */
  submissionAt: string;
  submissionYear: number;
  submissionWeek: number;
  /** @format date-time */
  feedbackDue?: string;
  /** @default false */
  feedbackComplete?: boolean;
  /** @default false */
  closed: boolean;
  beingProcessed?: number;
  /** @default false */
  plagiarized: boolean;
  /** @format date-time */
  plagiarizedDate?: string;
  /** @default false */
  readyToBePublished: boolean;
  readyToBePublishedNotSet?: boolean;
  /** @format date-time */
  readyToBePublishedAt?: string;
  publishingDenied?: boolean;
  /** @format date-time */
  publishingDeniedAt?: string;
  /** @default false */
  published: boolean;
  /** @format date-time */
  publishedAt?: string;
  notPublished?: boolean;
  /** @format date-time */
  notPublishedAt?: string;
  /** @format date-time */
  processingStartedAt?: string;
  processing?: boolean;
  processingAttempts?: number;
  feedbackKnowledgePoints?: FeedbackKnowledgePointDto[];
  feedbackGrades?: FeedbackGradeDto[];
  documents: DocumentDto[];
  internalNotes?: string;
  feedbackText?: string;
}

export interface AssignmentStatusDto {
  id: number;
  assignmentOverallStatusType: AssignmentOverallStatusTypeDto;
  submissionStatusType: SubmissionStatusTypeDto;
  latestSubmission: SubmissionDto;
  latestFeedback: SubmissionDto;
  user: SimpleUserDto;
}

export interface StudentProgressDto {
  id: number;
  code: string;
  progress: string;
}

export interface StudentClassStatusDto {
  id: number;
  classClosed: boolean;
  averageGrade: number;
  studentProgress: StudentProgressDto;
}

export interface KnowledgePointGroupedDto {
  id: number;
  code: string;
  knowledgePointClassificationName: string;
  order: number;
  knowledgePoints: KnowledgePointDto;
}

export interface CoachWithLabelDto {
  label: string;
  value: CoachDto;
  isEffective: boolean;
}

export interface CoachesDto {
  studentClassCoach: CoachWithLabelDto;
  classCoach: CoachWithLabelDto;
  lessonCoach?: CoachWithLabelDto;
  userCoach: CoachWithLabelDto;
}

export interface AssignmentDto {
  id: number;
  /** Simplified class information */
  class: {
    id?: number;
    className?: string;
  };
  classTopic: ClassTopicDto;
  assignmentType: AssignmentTypeDto;
  assignmentClassification: AssignmentClassificationDto;
  assignmentName: string;
  assignmentInstructions: string;
  assignmentDescription?: string;
  /** @format date-time */
  lastSave: string;
  /** @format date-time */
  dueDate: string;
  dueDateWeek: number;
  picture: DocumentDto;
  active: boolean;
  /** @default false */
  isFree: boolean;
  /** Whether assignment belongs to a subscription program */
  isSubscriptionProgram: boolean;
  readingDifficultyLevel: ReadingDifficultyLevelDto;
  rubricName?: RubricNameDto;
  rubricTypes: RubricTypeDto[];
  maxRounds: number;
  publishingAllowed: boolean;
  turnAroundTime: number;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  createdAt: string;
  assignmentStatus?: AssignmentStatusDto;
  studentClassStatus: StudentClassStatusDto;
  knowledgePointsGroups: KnowledgePointGroupedDto;
  documents: DocumentDto[];
  classDocuments: DocumentDto[];
  classTopicDocuments: DocumentDto[];
  /**
   * Minimum word limit for essay type OR minimum duration in seconds for video type (if 0, no minimum)
   * @default 100
   */
  essayWordLimitMin?: number;
  /**
   * Maximum word limit for essay type OR maximum duration in seconds for video type (if 0, no maximum)
   * @default 2000
   */
  essayWordLimitMax?: number;
  /** Bookmark ID */
  bookmarkId: number;
  coaches?: CoachesDto;
  order: number;
  /** Number of submissions the student has made for this assignment */
  studentSubmissionCount?: number;
}

export interface StudentLessonStatusDto {
  id: number;
  user: UserDto;
  lessonClosed: boolean;
  averageGrade: number;
  studentProgress: StudentProgressDto;
}

export interface DocumentLinkStatusTypeDto {
  id: number;
  code: string;
  documentLinkStatusType: string;
}

export interface EventActionTypeDto {
  id: number;
  code: string;
  action: string;
  language: LanguageDto;
}

export interface EventRecordTypeDto {
  id: number;
  code: string;
  tableType: string;
  eventActionType: EventActionTypeDto;
}

export interface EventDto {
  id: number;
  processed: boolean;
  processingAttempts: number;
  organization: OrganizationDto;
  eventRecordType: EventRecordTypeDto;
  relatedRecordId: number;
}

export interface EmailDto {
  id: number;
  organization: number;
  language: number;
  emailAddress?: string;
  user: number;
  createdByUser: number;
  emailTemplate: number;
  /** @default false */
  processed: boolean;
  /** @format date-time */
  processingDateTime: string;
  event: number;
  distributionString: string;
  notificationString?: string;
  /** @default false */
  acknowledged: boolean;
  emailStatus: number;
}

export interface CalendarNotificationDto {
  notification: string;
  badgeName: string;
  className?: string;
  classId?: number;
  classTopicId?: number;
  assignmentId?: number;
  topicName?: string;
  assignmentName?: string;
  badgeTextColor?: string;
  badgeBackgroundColor?: string;
  emailId?: number;
  eventId?: number;
}

export interface CalendarDto {
  date: string;
  notifications: CalendarNotificationDto[];
}

export interface StudentDashboardDto {
  calendar: CalendarDto;
  upcomingAssignments: AssignmentDto[];
  feedback: SubmissionDto[];
  recentlyCompleted: SubmissionDto[];
  insights: any[][];
  myClasses: ClassDto[];
  recentlyPublished: SubmissionDto[];
}

export interface MyStudentsDto {
  /**
   * The id of the user link
   * @example 1
   */
  id: number;
  /**
   * The id of the student
   * @example 1
   */
  studentId: number;
  /**
   * The first name of the student
   * @example "John"
   */
  firstName: string;
  /**
   * The last name of the student
   * @example "Doe"
   */
  lastName: string;
  /**
   * The number of assignments the student has
   * @example 1
   */
  assignmentsCount: number;
  /**
   * The number of assignments the student has
   * @example 1
   */
  waitingForFeedbackCount: number;
  /**
   * The earliest due date of the student
   * @format date-time
   * @example "2024-01-01"
   */
  earliestDueDate: string;
  /**
   * The earliest feedback date of the student
   * @format date-time
   * @example "2024-01-01"
   */
  earliestFeedbackDate: string;
  /**
   * The type of coach relationship
   * @example "STUDENT_CLASS_COACH"
   */
  coachType: string;
}

export interface SearchResultDto {
  /** The id of the search result (assignment, class, bookmark or other) */
  id: number;
  /** The id of the assignment */
  assignmentId?: number;
  /** The id of the class */
  classId?: number;
  /** The id of the class topic */
  classTopicId?: number;
  /** The name of the search result */
  name: string;
  /** The details of the search result */
  details: string;
  /** The type of the search result */
  type: string;
  /**
   * The created date of the search result
   * @format date-time
   */
  createdAt: string;
}

export interface UserLinkStatusDto {
  id: number;
  code: string;
  status: string;
}

export interface AdminStudentDto {
  id: number;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  age: number;
  /** @format date-time */
  dateOfBirth: string;
  coaches: CoachDto;
  householdStudentCount: number;
  household: HouseholdDto;
  suffix: string;
  fullUserName: string;
  notes: UserNoteDto[];
  userLinkStatus: UserLinkStatusDto;
  tutoringClassAssigned: boolean;
  flagged: boolean;
  active: boolean;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface StudentNotesFetchDto {
  /** @default "ASC" */
  order?: "ASC" | "DESC";
  /**
   * @min 1
   * @default 1
   */
  page?: number;
  /**
   * @min 1
   * @max 100
   * @default 10
   */
  take?: number;
  search?: string;
  studentId: number;
}

export interface PendingRelationDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  hash?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface MyChildrenDto {
  /**
   * The id of the user link
   * @example 1
   */
  id: number;
  /**
   * The id of the student
   * @example 1
   */
  studentId: number;
  /**
   * The first name of the student
   * @example "John"
   */
  firstName: string;
  /**
   * The last name of the student
   * @example "Doe"
   */
  lastName: string;
  /**
   * The email of the student
   * @example "john.doe@example.com"
   */
  email: string;
  /**
   * The relation of the student to the parent
   * @example "Parent"
   */
  relation: string;
  /** The status of the user link */
  linkStatus: UserLinkStatusDto;
}

export interface EnumDto {
  id: number;
  code: string;
  name: string;
  display: string;
}

export interface UserQuestionDto {
  id: number;
  question: string;
  /**
   * The type of field for the question
   * @example "text"
   */
  fieldType: USER_QUESTION_FIELD_TYPE;
  possibleAnswers?: EnumDto[];
}

export interface ClassCourseDto {
  id: number;
  class: ClassDto;
}

export interface SimpleCourseDto {
  id: number;
  order: number;
  courseName: string;
  purchasable: boolean;
}

export interface ProgramDto {
  id: number;
  order: number;
  programName: string;
  language: LanguageDto;
  courses: SimpleCourseDto[];
  costUSD: number;
  subscription: boolean;
  /** @format date-time */
  subscriptionFrom?: string;
  /** @format date-time */
  subscriptionTo?: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface CourseDto {
  id: number;
  order: number;
  courseName: string;
  courseSubName?: string;
  classCourses?: ClassCourseDto[];
  classSelector: number;
  classSelectorName: string;
  costUSD: number;
  subCourses: CourseDto[];
  purchasable: boolean;
  language: LanguageDto;
  program?: ProgramDto;
  tutoringSubjects: boolean;
  owningCourse?: SimpleCourseDto;
  subscription: boolean;
  subscriptionFrom: date;
  subscriptionTo: date;
  active: boolean;
}

export interface PromoCodeExtendedDto {
  id: number;
  promoCode: string;
  course?: CourseDto;
  discountValue: number;
  discountPercentage: number;
  active: boolean;
  /** @format date-time */
  validStartDate: string;
  /** @format date-time */
  validEndDate: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface AdminPaymentDto {
  id: number;
  paymentUSD: number;
  /** @format date-time */
  paymentDate: string;
  paymentProcessor: PaymentProcessorDto;
  user: BasicUserDto;
  userCourses: string[];
  paymentPending: boolean;
  /** @format date-time */
  createdAt: string;
}

export interface UserAttributeSearchDto {
  /** @default "ASC" */
  order?: "ASC" | "DESC";
  /**
   * @min 1
   * @default 1
   */
  page?: number;
  /**
   * @min 1
   * @max 500
   * @default 10
   */
  take?: number;
  search?: string;
  userId: number;
}

export interface DeleteUserAttributeDto {
  attributeId: number;
  userId: number;
}

export interface UserRoleTypeDto {
  id: number;
  roleTypeCode: string;
  roleTypeName: string;
}

export interface AdminUserDto {
  id: number;
  cognitoId: string;
  cognitoUsername: string;
  userType: UserTypeDto;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  fullUserName: string;
  userEmail: UserEmailDto;
  /** @default null */
  emailPendingVerification: boolean | null;
  userPhone: UserPhoneDto;
  /** @default null */
  phonePendingVerification: boolean | null;
  /** @format date-time */
  dateOfBirth?: string | null;
  age?: number | null;
  groupNumber: GroupNumber;
  /** @default false */
  isSSO?: boolean | null;
  googleUserId?: string | null;
  active: boolean;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  globalToken?: string;
  organization?: OrganizationDto;
  organizationId?: number;
  userAttributes: UserAttributeDto;
  userNotes: UserNoteDto;
  userRoleTypes: UserRoleTypeDto[];
}

export interface AdminUpdateUserDto {
  firstName?: string;
  middleName?: string | null;
  lastName?: string;
  organizationSlug?: string;
  userTypeId?: 7 | 8 | 0 | 1 | 2 | 4 | 5;
  email?: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth?: string;
  phone?: string;
}

export interface AdminCreateUserDto {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  organizationSlug: string;
  userTypeId: 7 | 8 | 0 | 1 | 2 | 4 | 5;
  email: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth: string;
  phone?: string;
}

export interface AdminFetchUserDto {
  /** @default "ASC" */
  order?: "ASC" | "DESC";
  /**
   * @min 1
   * @default 1
   */
  page?: number;
  /**
   * @min 1
   * @max 100
   * @default 10
   */
  take?: number;
  search?: string;
  /**
   * Whether to include email verified users
   * @default null
   */
  emailVerified?: boolean;
  /**
   * Whether to include phone verified users
   * @default null
   */
  phoneVerified?: boolean;
  /**
   * Whether to include active users
   * @default null
   */
  active?: boolean;
  /** The organization to filter by */
  organizationId?: number;
  /** The first name to filter by */
  firstName?: string;
  /** The last name to filter by */
  lastName?: string;
  /** The email to filter by */
  email?: string;
  /** The phone to filter by */
  phone?: string;
  /** The user type to filter by */
  userTypeId?: number;
  /** The user role type to filter by. Use 0 to filter users without a role. */
  userRoleTypeId?: number;
}

export interface StudentIdDto {
  /**
   * The ID of the student
   * @example 1
   */
  studentId: number;
}

export interface TimeZoneDto {
  id: number;
  code: string;
  daylightSavingsTime: boolean;
  timeZoneName: string;
  active: boolean;
  defaultTZ: boolean;
}

export interface RelationshipDto {
  /**
   * Type of relationship between coach and student
   * @example "Class Coach"
   */
  type: string;
  /**
   * Color key for UI representation
   * @example "class-coach"
   */
  colorKey: string;
  /** Classes associated with this relationship type */
  classes: string[];
  /** Lessons associated with this relationship type */
  lessons: string[];
}

export interface AdminCoachStudentDto {
  id: number;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  /** User email */
  email: string;
  /** Full name of the user */
  fullUserName: string;
  /** Different types of relationships between coach and student */
  relationships: RelationshipDto[];
  suffix: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface AdminUpdatedPaymentDto {
  id: number;
  paymentId?: string;
  parentFullName?: string;
  parentEmail?: string;
  studentFullName?: string;
  studentEmail?: string;
  programName?: string;
  courseName?: string;
  className?: number;
  paymentUSD: number;
  /** @format date-time */
  paymentDate: string;
  paymentPending: boolean;
  promoCode?: string;
  /** @format date-time */
  createdAt: string;
}

export interface ConfigurationGlobalDto {
  id?: number;
  organizationName?: string;
  colors?: OrganizationColorsDto;
  css?: string;
  logo?: DocumentDto;
  favicon?: DocumentDto;
  banner?: DocumentDto;
  videoMaxFileSize?: number;
  documentMaxFileSize?: number;
  frontendUrl?: string;
  configuration?: object;
}

export interface CreateExternalDocumentDto {
  url?: string;
  videoUrl?: string;
  published: boolean;
  pictureId?: number;
  readingDifficultyLevelId?: number;
  documentAccessPermissionId?: number;
  title: string;
}

export interface CreateUploadDocumentDto {
  /** @format binary */
  file: File;
  published: boolean;
  pictureId?: number;
  readingDifficultyLevelId?: number;
  documentAccessPermissionId?: number;
  title: string;
  isDownloadable?: boolean;
  order?: number;
}

export interface DocumentPublishItemDto {
  documentTagTypeId: number;
  /** Can be either a string value or a file */
  metaDataValue: string | File;
}

export interface DocumentPublishDto {
  /**
   * Document Link ID Type
   * @example 1
   */
  documentLinkIdTypeId: number;
  /**
   * Document publish data
   * @example [{"documentTagTypeId":1,"metaDataValue":"some value"}]
   */
  documentTags: DocumentPublishItemDto[];
}

export interface ArrayValueDto {
  id?: number;
  label: string;
}

export interface CreateDocumentTagTypeDto {
  documentTagName: string;
  documentTagTypeScopeId: number;
  arrayValue: boolean;
  attributeDataTypeId: number;
  keywordValueId?: number;
  fieldTypeId: number;
  isRequired: boolean;
  arrayValues?: ArrayValueDto[];
}

export interface DocumentTagTypeScopeDto {
  id: number;
  code: string;
  documentTagTypeScope: string;
}

export type Language = object;

export interface DocumentTagAttributeDataTypeDto {
  id: number;
  code: string;
  language: Language;
  dataTypeName: string;
}

export interface DocumentTagKeywordTypeDto {
  id: number;
  code: string;
  keywordType: string;
}

export interface DocumentTagFieldTypeDto {
  id: number;
  code: string;
  fieldType: string;
  description: string;
  defaultValue: string;
}

export interface DocumentTagTypeDto {
  id: number;
  code: string;
  documentTagTypeScope: DocumentTagTypeScopeDto;
  documentTagName: string;
  arrayValue: boolean;
  attributeDataType: DocumentTagAttributeDataTypeDto;
  keywordValue: DocumentTagKeywordTypeDto;
  fieldType: DocumentTagFieldTypeDto;
  isRequired: boolean;
  arrayValues?: any[][];
}

export interface InitiateUploadDto {
  fileName: string;
  mimeType: string;
  /** The size of the file in bytes (if empty, validation will be ignored) */
  fileSize?: number;
  partCount: number;
  isPublic?: boolean;
}

export interface PresignedUrlDto {
  /** Part number for multipart upload */
  partNumber: number;
  /** Signed URL for uploading the part */
  signedUrl: string;
}

export interface InitiateUploadResponseDto {
  uploadId: string;
  fileKey: string;
  /** Array of presigned URLs for multipart upload */
  presignedUrls: PresignedUrlDto[];
}

export interface PartDto {
  PartNumber: number;
  ETag: string;
}

export interface CompleteUploadDto {
  fileKey: string;
  fileName: string;
  mimeType: string;
  uploadId: string;
  parts: PartDto[];
}

export interface CompleteUploadResponseDto {
  id: number;
  published: boolean;
  picture?: number;
  title: string;
  documentMimeType: string;
  documentUrl: string;
  muxVideo: MuxVideoDto;
  documentAccessPermission: DocumentAccessPermissionDto;
  documentType: DocumentTypeDto;
  isDownloadable: boolean;
  fileKey: string;
  fileName: string;
  success: boolean;
  fileLocation: string;
}

export interface AbortUploadDto {
  fileKey: string;
  uploadId: string;
}

export interface AbortUploadResponseDto {
  success: boolean;
  message: string;
}

export interface CreateAssignmentDocumentTagDto {
  documentTagTypeId: number;
  /**
   * Can be either a string value or a file
   * @format binary
   */
  metaDataValue: File;
}

export interface CreateAdminAssignmentDto {
  assignmentTypeId: number;
  classTopicId: number;
  assignmentClassificationId: number;
  assignmentName: string;
  assignmentInstructions: string;
  assignmentDescription?: string;
  /** @format date-time */
  dueDate: string;
  readingDifficultyLevelId: number;
  rubricNameId?: number | null;
  maxRounds: number;
  publishingAllowed: boolean;
  active: boolean;
  /** @default false */
  isFree?: boolean;
  /** Minimum word limit for essay type OR minimum duration in seconds for video type */
  essayWordLimitMin?: number;
  /** Maximum word limit for essay type OR maximum duration in seconds for video type */
  essayWordLimitMax?: number;
  turnAroundTime: number;
  order: number;
  assignmentEssayTypeId?: number;
  assignmentJournalTypeId?: number;
  assignmentWritingPromptTypeId?: number;
  studentFiles?: File[] | null;
  coachFiles?: File[] | null;
  /**
   * Document tags for the assignment
   * @example [{"documentTagTypeId":1,"metaDataValue":"some value"}]
   */
  documentTags?: CreateAssignmentDocumentTagDto[];
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  coachFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  studentFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
}

export interface CloneAssignmentDto {
  assignmentId: number;
  classTopicId: number;
}

export interface UpdateAdminAssignmentDto {
  assignmentTypeId?: number;
  classTopicId?: number;
  assignmentClassificationId?: number;
  assignmentName?: string;
  assignmentInstructions?: string;
  assignmentDescription?: string;
  /** @format date-time */
  dueDate?: string;
  readingDifficultyLevelId?: number;
  rubricNameId?: number | null;
  maxRounds?: number;
  publishingAllowed?: boolean;
  active?: boolean;
  /** @default false */
  isFree?: boolean;
  /** Minimum word limit for essay type OR minimum duration in seconds for video type */
  essayWordLimitMin?: number;
  /** Maximum word limit for essay type OR maximum duration in seconds for video type */
  essayWordLimitMax?: number;
  turnAroundTime?: number;
  order?: number;
  assignmentEssayTypeId?: number;
  assignmentJournalTypeId?: number;
  assignmentWritingPromptTypeId?: number;
  studentFiles?: File[] | null;
  coachFiles?: File[] | null;
  /**
   * Document tags for the assignment
   * @example [{"documentTagTypeId":1,"metaDataValue":"some value"}]
   */
  documentTags?: CreateAssignmentDocumentTagDto[];
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  coachFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  studentFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /** The IDs of the files to remove */
  filesToRemove?: number[];
  /**
   * Object with document IDs as keys and order positions as values
   * @example {"1":1,"2":2}
   */
  reorderFiles?: Record<string, number>;
}

export interface AssignmentsByDateAssignmentStatusDto {
  user: SimpleUserDto;
}

export interface AssignmentsByDateAssignmentDto {
  id: string;
  assignmentName: string;
  assignmentStatus: AssignmentsByDateAssignmentStatusDto;
}

export interface AssignmentsByDateDto {
  date: string;
  assignments: AssignmentsByDateAssignmentDto[];
}

export interface UpdateAssignmentDto {
  /** @format date-time */
  lastSave?: string;
  latestSubmission?: number;
  latestFeedback?: number;
  assignmentOverallStatusType?: number;
  overallSubmissionStatusType?: number;
}

export interface UploadAssetDocumentsDto {
  files?: File[];
}

export interface LinkDocumentDto {
  classId: number;
  documentId: number;
  /** @default 4 */
  documentAccessPermissionId?: 4 | 3;
  /** @default true */
  isDownloadable?: boolean;
}

export interface UpsertFeedbackGradeDto {
  rubricType: number;
  grade: number;
}

export interface UpsertFeedbackKnowledgePointDto {
  knowledgePoint: number;
  feedback: string;
  sequenceOfText: string;
  paragraphNumber: number;
  grade: number;
  feedbackKnowledgePointSource?: number;
}

export interface UpdateSubmissionDto {
  files?: File[];
  autosaveContent?: object;
  feedbackGrades?: UpsertFeedbackGradeDto[];
  knowledgePoints?: UpsertFeedbackKnowledgePointDto[];
  plagiarized?: boolean;
  /** @format date-time */
  plagiarizedDate?: string;
  feedbackComplete?: boolean;
  readyToBePublished?: boolean;
  /** @format date-time */
  readyToBePublishedAt?: string;
  /** The IDs of the files to remove */
  filesToRemove?: number[];
  internalNotes?: string;
  feedbackText?: string;
}

export interface SubmitSubmissionDto {
  files?: File[];
  autosaveContent?: object;
  feedbackGrades?: UpsertFeedbackGradeDto[];
  knowledgePoints?: UpsertFeedbackKnowledgePointDto[];
  plagiarized?: boolean;
  /** @format date-time */
  plagiarizedDate?: string;
  feedbackComplete?: boolean;
  readyToBePublished?: boolean;
  /** @format date-time */
  readyToBePublishedAt?: string;
  /** The IDs of the files to remove */
  filesToRemove?: number[];
  internalNotes?: string;
  feedbackText?: string;
}

export interface UploadAssetDocumentDto {
  /** @format binary */
  file?: File;
  url?: string;
  documentAccessPermissionId?: 1 | 2 | 3 | 4;
  title: string;
}

export interface UploadVideoDto {
  /**
   * Original filename
   * @example "my-video.mp4"
   */
  fileName?: string;
  /**
   * Video duration in seconds
   * @example 120
   */
  duration?: number;
  /**
   * Video metadata as JSON string
   * @example "{"resolution": "1920x1080", "fps": 30}"
   */
  metadata?: string;
}

export interface SubmissionVideoDto {
  /**
   * Unique identifier for the submission video
   * @example 1
   */
  id: number;
  /**
   * ID of the associated submission
   * @example 123
   */
  submissionId: number;
  /**
   * Mux asset ID for the video
   * @example "asset_1234567890"
   */
  muxAssetId: string;
  /**
   * Mux playback ID for the video
   * @example "playback_1234567890"
   */
  muxPlaybackId: string;
  /**
   * Original filename of the video
   * @example "my-video.mp4"
   */
  fileName?: string;
  /**
   * File size in bytes
   * @example 10485760
   */
  fileSize?: number;
  /**
   * Video duration in seconds
   * @example 120
   */
  duration?: number;
  /**
   * Video metadata (width, height, format, bitrate, etc.)
   * @example {"width":1920,"height":1080,"format":"mp4","bitrate":2000000}
   */
  videoMetadata?: object;
  /**
   * Whether the video has been processed by AI
   * @example false
   */
  aiProcessed: boolean;
  /**
   * Timestamp when AI processing was completed
   * @format date-time
   * @example "2025-10-07T10:30:00Z"
   */
  aiProcessedAt?: string;
  /**
   * Timestamp when the record was created
   * @format date-time
   * @example "2025-10-07T10:00:00Z"
   */
  createdAt: string;
  /**
   * Timestamp when the record was last updated
   * @format date-time
   * @example "2025-10-07T10:30:00Z"
   */
  updatedAt: string;
}

export interface VideoCommentDto {
  id: number;
  submissionVideoId: number;
  authorId: number;
  knowledgePointId?: number;
  /** @example {"id":1,"name":"Knowledge Point 1","code":"KP1"} */
  knowledgePoint?: object;
  parentCommentId?: number;
  isStudentComment: boolean;
  timestamp?: number;
  comment: string;
  muxReplyAssetId?: string;
  muxReplyPlaybackId?: string;
  isAIGenerated: boolean;
  createdAt: date;
  updatedAt: date;
  /** @example [{"id":1,"comment":"Reply 1"}] */
  replies?: any[];
}

export type CreateVideoCommentDto = object;

export type UpdateVideoCommentDto = object;

export interface AssignmentInMenuDto {
  id: number;
  assignmentName: string;
  maxRounds: number;
  round: number;
}

export interface AssignmentDetailsDto {
  id: number;
  assignmentName: string;
  assignmentInstructions: string;
  assignmentDescription?: string;
  active: boolean;
  /** Class ID for fetching syllabus */
  classId: number;
  /** Class Topic ID for fetching syllabus */
  classTopicId: number;
  /** @format date-time */
  dueDate: string;
  /** Whether assignment belongs to a subscription program */
  isSubscriptionProgram: boolean;
  rubricTypes: RubricTypeDto[];
  knowledgePointsGroups: KnowledgePointGroupedDto;
  documents: DocumentDto[];
  classDocuments: DocumentDto[];
  classTopicDocuments: DocumentDto[];
  /** Simplified class information */
  class?: {
    id?: number;
    className?: string;
  };
  classTopic?: ClassTopicDto;
}

export interface AdminAssignmentOverviewDto {
  /** Assignment ID */
  assignmentId: string;
  /** Assignment title */
  title: string;
  /** Assignment type (ESSAY, WORKSHEET, LESSON) */
  assignmentType: string;
  /** Assignment classification (code and display name) */
  assignmentClassification: object;
  /** Assignment overall status (Draft 1, Feedback Received, etc.) */
  assignmentStatus: string;
  /**
   * Whether assignment is effectively complete from student/coach perspective (Done status)
   * @example true
   */
  isEffectivelyComplete: boolean;
  /**
   * Current round calculated using same logic as student/coach views (max of submission and feedback rounds)
   * @example 2
   */
  currentRoundConsistent: number;
  /**
   * Round progress display matching student/coach views
   * @example "2/3 Rounds"
   */
  roundProgressDisplay: string;
  /** Student assigned to this assignment */
  assignee: object;
  /** Course information */
  course: object;
  /** Assignment due date */
  dueAt: string | null;
  /** Assignment submission date */
  submittedAt: string | null;
  /** Assignment graded date */
  gradedAt: string | null;
  /**
   * Student submission status with code, text, and color
   * @example {"code":"SUBMITTED_ON_TIME","text":"Submitted On Time","color":"green"}
   */
  submissionStatus: object;
  /**
   * Coach feedback status with code, text, and color
   * @example {"code":"AWAITING_GRADING","text":"Awaiting Grading","color":"blue"}
   */
  feedbackStatus: object;
  /** Days until due date */
  daysUntilDue: number | null;
  /** Days overdue */
  daysOverdue: number | null;
  /** Days submitted early (negative) or late (positive). Undefined if not submitted. */
  daysSubmittedEarlyLate: number | null;
  /** Days graded early (negative) or late (positive). Undefined if not graded. */
  daysGradedEarlyLate: number | null;
  /** Days since feedback period started (when student submitted). Undefined if not submitted. */
  daysSinceFeedbackPeriodStarted: number | null;
  /** Confidence score for on-track status */
  onTrackConfidence: number | null;
  /** Coach feedback timing for this specific assignment */
  coachFeedbackTiming: object | null;
  /** Recent activity timeline */
  activity: any[];
  /** Submissions overview for tracking program progress */
  submissionsOverview: object | null;
  /** Optional diagnostics about missing expected status records or other inconsistencies */
  diagnostics?: object;
  /** All available knowledge points for this assignment context (for comment display) */
  availableKnowledgePoints?: any[];
}

export interface ContentAnalysisDto {
  /** Content type (slate-nodes, object, string, etc.) */
  type: string;
  /** Whether content has highlighting/comments */
  hasHighlights: boolean;
  /** Number of content nodes/items */
  nodeCount: number;
  /** Content structure description */
  structure: string;
  /** Content richness level (rich, plain, invalid) */
  richness: string;
}

export interface RichContentSubmissionDto {
  /** Submission ID */
  submissionId: number;
  /** Assignment ID */
  assignmentId: number;
  /** Assignment name */
  assignmentName: string;
  /** Student ID */
  studentId: number;
  /** Student first name */
  studentFirstName: string;
  /** Student last name */
  studentLastName: string;
  /** Organization ID */
  organizationId: number;
  /** Organization name */
  organizationName: string;
  /** Submission type name */
  submissionTypeName: string;
  /**
   * Submission date
   * @format date-time
   */
  submissionAt: string;
  /** Whether submission is closed */
  closed: boolean;
  /** Whether submission is plagiarized */
  plagiarized: boolean;
  /** Whether feedback is complete */
  feedbackComplete: boolean;
  /** Content analysis */
  contentAnalysis: ContentAnalysisDto;
  /** Admin overview URL for testing */
  adminUrl: string;
}

export interface RichContentAssignmentDto {
  /** Assignment ID */
  assignmentId: number;
  /** Assignment name */
  assignmentName: string;
  /** Student ID */
  studentId: number;
  /** Student first name */
  studentFirstName: string;
  /** Student last name */
  studentLastName: string;
  /** Organization ID */
  organizationId: number;
  /** Organization name */
  organizationName: string;
  /** Total number of submissions */
  totalSubmissions: number;
  /** Number of draft submissions */
  draftCount: number;
  /** Number of feedback submissions */
  feedbackCount: number;
  /** Number of submissions with highlights */
  highlightedSubmissions: number;
  /**
   * Latest activity date
   * @format date-time
   */
  latestActivity: string;
  /** Array of submission IDs */
  submissionIds: number[];
  /** Admin overview URL for testing */
  adminUrl: string;
}

export interface RichContentStudentDto {
  /** Student ID */
  studentId: number;
  /** Student first name */
  studentFirstName: string;
  /** Student last name */
  studentLastName: string;
  /** Organization ID */
  organizationId: number;
  /** Organization name */
  organizationName: string;
  /** Number of assignments */
  assignmentCount: number;
  /** Total number of submissions */
  submissionCount: number;
  /** Number of submissions with highlights */
  highlightedSubmissions: number;
  /** Number of draft submissions */
  draftCount: number;
  /** Number of feedback submissions */
  feedbackCount: number;
  /**
   * Latest submission date
   * @format date-time
   */
  latestSubmission: string;
  /** Array of assignment IDs */
  assignmentIds: number[];
}

export interface RichContentResultDto {
  /** Search mode used */
  mode: string;
  /** Total number of results found */
  totalResults: number;
  /** Search filters applied */
  filters: object;
  /** Submissions results (when mode=submissions) */
  submissions?: RichContentSubmissionDto[];
  /** Assignment results (when mode=assignments) */
  assignments?: RichContentAssignmentDto[];
  /** Student results (when mode=students) */
  students?: RichContentStudentDto[];
  /** Summary statistics */
  summary: object;
}

export interface UpdateSubmissionToBePublishedDto {
  isReadyToBePublished: boolean;
}

export interface UpdateSubmissionPlagiarismDto {
  isPlagiarism: boolean;
}

export interface UpdateSubmissionPublishingDeniedDto {
  isPublishingDenied: boolean;
}

export interface CreateRubricTypeDto {
  rubricNameId: number;
  code: string;
  maxGrade: number;
  totalGrade: boolean;
  rubricType: string;
  order: number;
  languageId?: number;
}

export interface UpdateRubricTypeDto {
  rubricNameId?: number;
  code?: string;
  maxGrade?: number;
  totalGrade?: boolean;
  rubricType?: string;
  order?: number;
  languageId?: number;
}

export interface CreateRubricNameDto {
  rubricName: string;
  order: number;
  languageId?: number;
}

export interface UpdateRubricNameDto {
  rubricName?: string;
  order?: number;
  languageId?: number;
}

export interface CreateKnowledgePointDto {
  knowledgePointName: string;
  knowledgePointClassificationId?: number;
  order?: number;
}

export interface UpdateKnowledgePointDto {
  knowledgePointName?: string;
  knowledgePointClassificationId?: number;
  order?: number;
}

export interface CreateKnowledgePointClassificationDto {
  knowledgePointClassificationName: string;
  order?: number;
  languageId?: number;
}

export interface UpdateKnowledgePointClassificationDto {
  knowledgePointClassificationName?: string;
  order?: number;
  languageId?: number;
}

export interface StudentAssignmentStatusMatrixRequestDto {
  /**
   * Array of student IDs to get assignment statuses for
   * @example [123,456,789]
   */
  studentIds: number[];
  /**
   * Optional array of assignment IDs to filter by. If not provided, all assignments for the class topic will be included
   * @example [1,2,3]
   */
  assignmentIds?: number[];
}

export interface StudentAssignmentStatusDto {
  /**
   * Student ID
   * @example 123
   */
  studentId: number;
  /**
   * Assignment ID
   * @example 456
   */
  assignmentId: number;
  /**
   * Current status of the assignment for this student
   * @example "Draft 1"
   */
  status:
    | "Not Started"
    | "Draft 1"
    | "Feedback 1"
    | "Draft 2"
    | "Feedback 2"
    | "Draft 3"
    | "Completed"
    | "To Be Published"
    | "Published"
    | "Plagiarized";
  /**
   * Whether the assignment has been submitted
   * @example true
   */
  hasSubmission: boolean;
  /**
   * Whether feedback is complete for the latest submission
   * @example false
   */
  feedbackComplete: boolean;
  /**
   * Latest submission date
   * @format date-time
   * @example "2024-01-15T10:30:00Z"
   */
  latestSubmissionAt?: string;
  /**
   * Number of submissions for this assignment
   * @example 2
   */
  submissionCount: number;
}

export interface StudentAssignmentStatusMatrixResponseDto {
  /** Array of students included in the matrix */
  students: SimpleUserDto[];
  /** Array of assignments included in the matrix */
  assignments: AssignmentDto[];
  /** Matrix of student assignment statuses */
  statusMatrix: StudentAssignmentStatusDto[];
}

export interface KnowledgePointRelationDto {
  id: number;
  knowledgePoint: KnowledgePointDto;
  order: number;
  ownerName: string;
  ownerType: "Assignment" | "Class" | "Lesson" | "Organization";
}

export interface CreateKnowledgePointOwnerDto {
  knowledgePointId: number;
  order?: number;
  organizationIds?: number[];
  classIds?: number[];
  lessonIds?: number[];
  assignmentIds?: number[];
}

export interface CopyKnowledgePointOwnersDto {
  fromClassId?: number;
  fromLessonId?: number;
  fromAssignmentId?: number;
  organizationIds?: number[];
  classIds?: number[];
  lessonIds?: number[];
  assignmentIds?: number[];
}

export interface CreateClassDto {
  /** @example "Class 1" */
  className: string;
  /** @example "Class description" */
  description?: string;
  /** Formatted class overview with paragraphs and bullets */
  classOverview?: string;
  /** Array of learning objectives/bullet points */
  whatYoullLearn?: string[];
  /** ID of related bootcamp course for upgrade promotion */
  relatedBootcampCourseId?: number;
  /** Custom text to display in banner byline area (for bootcamp classes) */
  bylineText?: string;
  /** Course IDs */
  courseIds?: number[] | null;
  /**
   * @default 2
   * @example 1
   */
  classTypeId?: number;
  coachId?: number | null;
  /** @format date-time */
  startAt: string;
  /** @format date-time */
  endAt?: string;
  /** @default false */
  closed: boolean;
  /** @default false */
  active: boolean;
  /** @default false */
  archived: boolean;
  /** @default 0 */
  order?: number;
  classCoachFiles?: File[] | null;
  classStudentFiles?: File[] | null;
  /** @format binary */
  iconPicture?: File;
  /** @format binary */
  smallPicture?: File;
  /** @format binary */
  largePicture?: File;
  rubricNameId?: number | null;
  /** @default false */
  isTemplate: boolean;
  cloneFromClassId?: number;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classCoachFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classStudentFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /** @default true */
  purchasable?: boolean;
}

export interface ClassInMenuDto {
  id: number;
  className: string;
  description?: string;
  smallPicture: DocumentDto;
  /** Bookmark ID */
  bookmarkId: number;
}

export interface UpdateClassDto {
  /** @example "Class 1" */
  className?: string;
  /** @example "Class description" */
  description?: string;
  /** Formatted class overview with paragraphs and bullets */
  classOverview?: string;
  /** Array of learning objectives/bullet points */
  whatYoullLearn?: string[];
  /** ID of related bootcamp course for upgrade promotion */
  relatedBootcampCourseId?: number;
  /** Custom text to display in banner byline area (for bootcamp classes) */
  bylineText?: string;
  /** Course IDs */
  courseIds?: number[] | null;
  /**
   * @default 2
   * @example 1
   */
  classTypeId?: number;
  coachId?: number | null;
  /** @format date-time */
  startAt?: string;
  /** @format date-time */
  endAt?: string;
  /** @default false */
  closed?: boolean;
  /** @default false */
  active?: boolean;
  /** @default false */
  archived?: boolean;
  /** @default 0 */
  order?: number;
  classCoachFiles?: File[] | null;
  classStudentFiles?: File[] | null;
  /** @format binary */
  iconPicture?: File;
  /** @format binary */
  smallPicture?: File;
  /** @format binary */
  largePicture?: File;
  rubricNameId?: number | null;
  /** @default false */
  isTemplate?: boolean;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classCoachFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /**
   * Object with document IDs as keys and object with isDownloadable as values
   * @example {"1":{"isDownloadable":true},"2":{"isDownloadable":true}}
   */
  classStudentFilesFlags?: Record<
    string,
    {
      isDownloadable?: boolean;
    }
  >;
  /** @default true */
  purchasable?: boolean;
  /** The IDs of the files to remove */
  filesToRemove?: number[];
  /**
   * Object with document IDs as keys and order positions as values
   * @example {"1":1,"2":2}
   */
  reorderFiles?: Record<string, number>;
}

export interface CreateProgramDto {
  programName: string;
  costUSD: number;
  languageId?: number;
  subscription: boolean;
  /** @format date-time */
  subscriptionFrom?: string;
  /** @format date-time */
  subscriptionTo?: string;
  /** @default 0 */
  order?: number;
}

export interface UpdateProgramDto {
  programName?: string;
  costUSD?: number;
  languageId?: number;
  subscription?: boolean;
  /** @format date-time */
  subscriptionFrom?: string;
  /** @format date-time */
  subscriptionTo?: string;
  /** @default 0 */
  order?: number;
}

export interface CreateCourseDto {
  languageId?: number;
  courseName: string;
  courseSubName?: string;
  programId: number;
  /** Class IDs */
  classIds?: number[] | null;
  costUSD: number;
  subscription: boolean;
  /** @format date-time */
  subscriptionFrom?: string;
  /** @format date-time */
  subscriptionTo?: string;
  active: boolean;
  purchasable: boolean;
  /** @format binary */
  largePicture?: File;
  /** @default 0 */
  order?: number;
}

export interface UpdateCourseDto {
  languageId?: number;
  courseName?: string;
  courseSubName?: string;
  programId?: number;
  /** Class IDs */
  classIds?: number[] | null;
  costUSD?: number;
  subscription?: boolean;
  /** @format date-time */
  subscriptionFrom?: string;
  /** @format date-time */
  subscriptionTo?: string;
  active?: boolean;
  purchasable?: boolean;
  /** @format binary */
  largePicture?: File;
  /** @default 0 */
  order?: number;
}

export interface EnrollToCourseDto {
  studentId: number;
  courseId: number;
  classIds: number[];
}

export interface EnrollToClassDto {
  studentId: number;
  classId: number;
}

export interface EnrollToClassTopicDto {
  studentId: number;
  classTopicId: number;
}

export interface EnrollToAssignmentDto {
  studentId: number;
  assignmentId: number;
}

export interface GetCoachDto {
  id: number;
  userType: UserTypeDto;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  suffix: string;
  fullUserName: string;
  userEmail: UserEmailDto;
  userPhone: UserPhoneDto;
  bioDescription?: string | null;
  bioPicture?: DocumentDto | null;
  tutoringClassAssigned?: boolean | null;
}

export interface ChangePasswordDto {
  oldPassword: string;
  newPassword: string;
}

export interface ResetPasswordDto {
  username: string;
}

export interface ConfirmResetPasswordDto {
  username: string;
  password: string;
  code: string;
}

export interface ChangeEmailDto {
  newEmail: string;
}

export interface ConfirmChangeEmailDto {
  confirmationCode: string;
}

export interface ConfirmAccountLostPasswordDto {
  /** The confirmation code of the user */
  confirmationCode: string;
  /** The sub ("user" provided in the URL) of the user */
  sub: string;
}

export interface ChangePhoneDto {
  newPhoneNumber: string;
}

export interface ConfirmChangePhoneDto {
  confirmationCode: string;
}

export interface UserPaymentDto {
  id: number;
}

export interface UserBillingDto {
  id: number;
  paymentUSD: number;
  paymentPending: boolean;
  /** @format date-time */
  paymentDate: string;
  userCourses: string[];
  user: SimpleUserDto;
  parent: SimpleUserDto;
}

export interface CreateUserGuardianDto {
  relationShipType: number;
  firstName: string;
  lastName: string;
  userEmail: string;
  userPhone: string;
  address1: string;
  city: number;
  country: number;
  stateProvince: number;
  postalCode: number;
  primaryContactUser?: boolean;
}

export interface UpdateUserGuardianDto {
  relationShipType?: number;
  firstName?: string;
  lastName?: string;
  userEmail?: string;
  userPhone?: string;
  address1?: string;
  city?: number;
  country?: number;
  stateProvince?: number;
  postalCode?: number;
  primaryContactUser?: boolean;
}

export interface PostRegisterStudentDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  userAnswers?: object;
  /** Password must be at least 8 characters long, contain at least 1 symbol, 1 number, and 1 uppercase letter */
  password: string;
  confirmPassword: string;
  email: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth: string;
  /** User timezone selection for time-sensitive information display */
  timezone?: string;
  phone?: string;
  termsAccepted?: boolean;
  smsAccepted?: boolean;
}

export interface PostRegisterParentDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  userAnswers?: object;
  /** Password must be at least 8 characters long, contain at least 1 symbol, 1 number, and 1 uppercase letter */
  password: string;
  confirmPassword: string;
  email: string;
  phone?: string;
  termsAccepted?: boolean;
  smsAccepted?: boolean;
}

export interface PostRegisterCoachDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  /** Password must be at least 8 characters long, contain at least 1 symbol, 1 number, and 1 uppercase letter */
  password: string;
  confirmPassword: string;
  email: string;
  phone?: string;
  termsAccepted?: boolean;
  smsAccepted?: boolean;
}

export interface PostRegisterLocalAdministratorDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  email: string;
  phone?: string;
  termsAccepted?: boolean;
  smsAccepted?: boolean;
}

export interface ResendConfirmationCodeDto {
  username: string;
}

export interface UserDetailsByRegistrationCodeDto {
  id: number;
  cognitoId: string;
  userEmail: UserEmailDto;
  userPhone: UserPhoneDto;
  /** @format date-time */
  createdAt: string;
}

export interface CreateCoachDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth: string;
  email: string;
  phone: string;
  address1: string;
  cityId: number;
  countryId: number;
  stateProvinceId: number;
  postalCodeId: number;
  /** Array of educational backgrounds in format [{ educationalSchool: string, graduationYear: number }] */
  educationalBackground?: {
    educationalSchool?: string;
    graduationYear?: number;
  }[];
}

export interface UpdateCoachDto {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth?: string;
  email?: string;
  phone?: string;
  address1?: string;
  cityId?: number;
  countryId?: number;
  stateProvinceId?: number;
  postalCodeId?: number;
  /** Array of educational backgrounds in format [{ educationalSchool: string, graduationYear: number }]. IT WILL OVERRIDE THE EXISTING EDUCATIONAL BACKGROUNDS IF PROVIDED (EVEN NULL) */
  educationalBackground?: {
    educationalSchool?: string;
    graduationYear?: number;
  }[];
}

export interface CreateUserNoteDto {
  title: string;
  note: string;
  userId: number;
}

export interface UpdateUserNoteDto {
  title?: string;
  note?: string;
  userId?: number;
}

export interface CreateUserAttributeDto {
  attributeId: number;
  userId: number;
  /** The value of the user attribute sent as a string<br><br><b>boolean</b> ("1", "0", "true", "false")<br><b>integer</b> ("1", "2", "3")<br><b>float</b> ("1.1", "2.2")<br><b>string</b> ("John", "Doe") */
  value: string;
}

export interface UpdateUserAttributeDto {
  attributeId: number;
  userId: number;
  /** The value of the user attribute sent as a string<br><br><b>boolean</b> ("1", "0", "true", "false")<br><b>integer</b> ("1", "2", "3")<br><b>float</b> ("1.1", "2.2")<br><b>string</b> ("John", "Doe") */
  value: string;
}

export interface CreateStudentDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth: string;
  email: string;
  phone?: string;
  /** Household exact name (creates if do not exists) */
  household: string;
}

export interface UpdateStudentDto {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth?: string;
  email?: string;
  phone?: string;
  /** Household exact name (creates if do not exists) */
  household?: string;
  suffix?: string;
  address1?: string;
  address2?: string;
  city?: number;
  country?: number;
  stateProvince?: number;
  postalCode?: number;
  sameAsBillingAddress?: boolean;
  billingAddress1?: string;
  billingAddress2?: string;
  billingCity?: number;
  billingCountry?: number;
  billingStateProvince?: number;
  billingPostalCode?: number;
  phoneNumber?: string;
}

export interface AssignCoachDto {
  studentId: number;
  coachId: number;
}

export interface AssignStudentClassCoachDto {
  studentId: number;
  classId: number;
  coachId: number;
}

export interface PromoCodeDto {
  id: number;
  promoCode: string;
}

export interface UserCourseDto {
  id: number;
  costChargedUSD: number;
  paid: boolean;
  course: CourseDto;
  promoCode: PromoCodeDto;
  classIds: number[];
  /** @format date-time */
  paymentDate?: string;
}

export interface CreateUserCourseDto {
  courseId: number;
  classIds: number[];
}

export interface CreateUserCourseDtoV2 {
  userCourses: CreateUserCourseDto[];
}

export interface CreateStudentByParentDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth: string;
  email: string;
  phone?: string;
  /** Password must be at least 8 characters long, contain at least 1 symbol, 1 number, and 1 uppercase letter */
  password: string;
  confirmPassword: string;
  /** Relationship between the student and the parent/guardian */
  relationship: 22 | 2 | 1 | 9 | 10;
  bioDescription?: string;
  /** @format binary */
  bioPicture?: File;
}

export interface UpdateStudentByParentDto {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  suffix?: string;
  /** Date of birth in the format YYYY-MM-DD */
  dateOfBirth?: string;
  email?: string;
  phone?: string;
  /** Password must be at least 8 characters long, contain at least 1 symbol, 1 number, and 1 uppercase letter */
  password?: string;
  confirmPassword?: string;
  /** Relationship between the student and the parent/guardian */
  relationship?: 22 | 2 | 1 | 9 | 10;
  bioDescription?: string;
  /** @format binary */
  bioPicture?: File;
}

export interface CreateAttributeDto {
  attributeName: string;
  languageId?: number;
  attributeDataTypeId: number;
}

export interface UpdateAttributeDto {
  attributeName: string;
}

export interface AdminCreateUserRelationshipDto {
  parentId: number;
  studentId: number;
  userLinkType: 9 | 10 | 22;
}

export interface AdminPasswordDto {
  /** Password must be at least 6 characters long */
  password: string;
}

export interface AdminAccessCodeDto {
  /** Access code must be at least 6 characters long and at most 15 characters long. If empty it will generate a new access code. */
  accessCode?: string;
}

export interface AdminVerifyAttributeDto {
  /** Attributes to verify. */
  attributes: ("email" | "phone_number")[];
}

export interface CreateBookmarkDto {
  bookmarkName: string;
  bookmark: string;
  bookmarkFolder?: number;
  bookmarkType?: number;
  bookmarkRelationId?: number;
  order?: number;
}

export interface BookmarkDto {
  id: number;
  bookmarkName: string;
  bookmark: string;
  bookmarkType: BookmarkTypeDto;
  bookmarks?: string[];
  bookmarkRelationId: number;
  order?: number;
}

export interface UpdateBookmarkDto {
  bookmarkName?: string;
  bookmark?: string;
  bookmarkFolder?: number;
  bookmarkType?: number;
  bookmarkRelationId?: number;
  order?: number;
}

export interface BookmarkOrderItem {
  id: number;
  order: number;
}

export interface ReorderBookmarksDto {
  bookmarks: BookmarkOrderItem[];
}

export interface InviteEmailsDto {
  /** Emails to send */
  emails: string[];
}

export interface PasswordPolicyDto {
  id: number;
  name: string;
  description?: string;
  userType: UserTypeDto;
  userTypeId: number;
  /** @default 8 */
  minLength: number;
  /** @default 128 */
  maxLength: number;
  /** @default 1 */
  minLowerCase: number;
  /** @default 1 */
  minUpperCase: number;
  minNumbers?: number;
  minSpecialCharacters?: number;
}

export interface PaymentProcessIntentDto {
  returnUrl: string;
  studentId?: number;
}

export interface SubscriptionCheckoutDto {
  /**
   * The ID of the subscription plan to checkout
   * @example 1
   */
  subscriptionPlanId: number;
  /**
   * URL to redirect to after successful checkout
   * @example "http://localhost:3000/subscription/success"
   */
  successUrl: string;
  /**
   * URL to redirect to if checkout is cancelled
   * @example "http://localhost:3000/subscription/cancel"
   */
  cancelUrl: string;
}

export interface SubscriptionCancelDto {
  /**
   * If true, cancel at the end of the current billing period. If false, cancel immediately. Defaults to true.
   * @default true
   * @example true
   */
  cancelAtPeriodEnd?: boolean;
}

export interface CreateSubscriptionPlanDto {
  /**
   * Billing interval
   * @example "month"
   */
  billingInterval: "month" | "year";
  /**
   * Price in USD
   * @min 0.01
   * @example 29.99
   */
  priceUSD: number;
}

export interface UpdateSubscriptionPlanPriceDto {
  /**
   * New price in USD
   * @min 0.01
   * @example 15.99
   */
  priceUSD: number;
}

export interface UpdateSubscriptionPlanActiveDto {
  /**
   * Whether the subscription plan should be active
   * @example true
   */
  active: boolean;
}

export interface ApplyPromoCodeDto {
  promoCode: string;
}

export interface CreatePromoCodeDto {
  promoCode: string;
  course?: number | null;
  discountValue?: number | null;
  discountPercentage?: number | null;
  active: boolean;
  /** @format date-time */
  validStartDate?: string;
  /** @format date-time */
  validEndDate?: string;
}

export interface UpdatePromoCodeDto {
  promoCode?: string;
  course?: number | null;
  discountValue?: number | null;
  discountPercentage?: number | null;
  active?: boolean;
  /** @format date-time */
  validStartDate?: string;
  /** @format date-time */
  validEndDate?: string;
}

export interface CreateEventDto {
  /** @default false */
  processed: boolean;
  eventRecordTypeId: number;
  relatedRecordId: number;
}

export interface UpdateEventDto {
  /** @default false */
  processed?: boolean;
  eventRecordTypeId?: number;
  relatedRecordId?: number;
  /** @default 0 */
  processingAttempts: number;
}

export interface AssignmentsStatusDto {
  assignmentStatus: EnumDto[];
  assignmentProgress: EnumDto[];
  assignmentType: EnumDto[];
  lesson: EnumDto[];
  dueDateWeek: EnumDto[];
  student: EnumDto[];
  priority: EnumDto[];
  assignmentClassification: EnumDto[];
  readingDifficultyLevel: EnumDto[];
}

export interface ClassesStatusDto {
  /** If organizationId is empty, it will return empty array */
  type: EnumDto[];
  /** If organizationId is empty, it will return empty array */
  studentProgress: EnumDto[];
}

export interface BookmarksStatusDto {
  type: EnumDto[];
}

export interface FeedbackStatusDto {
  type: EnumDto[];
}

export interface SubmissionStatusDto {
  statusType: EnumDto[];
  submissionType: EnumDto[];
  submissionUsageType: EnumDto[];
}

export interface FiltersDto {
  publicationType: EnumDto[];
  assignments: AssignmentsStatusDto[];
  lessons: EnumDto[];
  classes: ClassesStatusDto[];
  bookmarks: BookmarksStatusDto[];
  feedbacks: FeedbackStatusDto[];
  submissions: SubmissionStatusDto[];
  knowledgePoints: EnumDto[];
  userLinkTypes: UserLinkTypeDto[];
  globalSearch: EnumDto[];
  householdResources: EnumDto[];
  eventRecordTypes: EnumDto[];
  userLinkStatus: EnumDto[];
  userLinkTypesParentsGuardians: EnumDto[];
  userLinkTypesParentsGuardianStudent: EnumDto[];
  coursesClassSelector: EnumDto[];
  assignmentSortType: EnumDto[];
  classSortType: EnumDto[];
  classTopicSortType: EnumDto[];
}

export interface UsernamePasswordLoginDto {
  /**
   * User email address
   * @example "user@letterly.io"
   */
  username: string;
  /**
   * User password
   * @example "FileSuccessfullyLinkedAndSecured544123!"
   */
  password: string;
}

export interface CognitoCustomAuth {
  id: string;
  username: string;
  email: string;
  organization: string;
}

export interface MatrixKnowledgePointDto {
  knowledgePointId: number;
  percentage: number;
  textColor: string;
  boxColor: string;
  dulled: boolean;
  /** @format date-time */
  lastPracticed: string;
}

export interface AggregatedMatrixItemDto {
  classificationGroupId: string;
  knowledgePoints: MatrixKnowledgePointDto[];
}

export interface AggregatedMatrixDivisionDto {
  matrix: AggregatedMatrixItemDto[];
  /** @format date-time */
  dateFrom: string;
  /** @format date-time */
  dateTo: string;
}

export interface AggregatedMatrixDto {
  classificationGroups: AggregatedMatrixDivisionDto[];
  divisions: AggregatedMatrixDivisionDto[];
}

export interface StatisticDto {
  wordWritten: number;
  skillImproved: number;
  timeSpentStudying: number;
  numberAssignments: number;
  numberArticlesPublished: number;
  feedbackRevisedPercentage: number;
  averageGrade: number;
  assignmentsOnTimePercentage: number;
  numberAssignmentsVer2?: number;
}

export interface StatisticRubricDto {
  rubricTypeName: string;
  avgLastGrade: number;
  lastGrade: number;
  rubricName: string;
  totalGrade: boolean;
}

export interface GroupedStatisticRubricDto {
  rubricName: string;
  rubrics: StatisticRubricDto[];
}

export interface CountsObject {
  organizations: number;
  classes: number;
  lessons: number;
  assignments: number;
  students: number;
  coaches: number;
  courses: number;
  programs: number;
  households: number;
}

export interface LinkItem {
  label: string;
  link: string;
}

export interface AdministratorDashboardDto {
  counts: CountsObject;
  links: LinkItem[];
}

export interface CreateUrlDto {
  url: string;
}

export interface UrlDto {
  code: string;
  url: string;
  /** @example "https://link.letterly.io/12345678" */
  full_url: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface AuthEvent {
  /**
   * The event ID
   * @example 1
   */
  id: number;
  /**
   * The event name
   * @example "login"
   */
  event: string;
  /**
   * The organization name
   * @example "organization"
   */
  organization: string;
  /**
   * The user name
   * @example "user"
   */
  user: string;
  /**
   * The event data [can be null or json]
   * @example {"key":"value"}
   */
  data?: object;
  /**
   * The event creation date
   * @format date-time
   * @example "2021-01-01T00:00:00.000Z"
   */
  createdAt: string;
}

export interface CreateAuthEventDto {
  /**
   * The event name
   * @example "login"
   */
  event: string;
  /**
   * The organization name
   * @example "organization"
   */
  organization: string;
  /**
   * The user name
   * @example "user"
   */
  user: string;
  /**
   * The event data
   * @example {"key":"value"}
   */
  data?: object;
}

export interface SocialLoginDto {
  hash: string;
  userTypeId: number;
  organizationSlug: string;
  /** @format date-time */
  createdAt: string;
}

export interface CreateSocialLoginDto {
  hash: string;
  userTypeId: number;
  organizationSlug: string;
}

export interface UpdateSocialLoginDto {
  hash: string;
}

export interface LinkDto {
  /**
   * The user ID
   * @example "1234567890"
   */
  cognitoId: string;
  /**
   * The provider user ID
   * @example "1234567890"
   */
  providerUserId: string;
}

export namespace ISinglePurchasePage {
  /**
   * No description
   * @tags Single Purchase Page
   * @name SinglePurchasePageControllerGetPrograms
   * @request GET:/single-purchase-page/programs
   */
  export namespace SinglePurchasePageControllerGetPrograms {
    export type RequestParams = {};
    export type RequestQuery = {
      /** The search query */
      search?: string;
      /**
       * The organization ID
       * @example 1
       */
      organizationId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = any;
    export type ResponseError = SspProgramDto[];
  }
  /**
   * No description
   * @tags Single Purchase Page
   * @name SinglePurchasePageControllerGetCourses
   * @request GET:/single-purchase-page/courses
   */
  export namespace SinglePurchasePageControllerGetCourses {
    export type RequestParams = {};
    export type RequestQuery = {
      /** The search query */
      search?: string;
      /**
       * The program ID
       * @example 1
       */
      programId: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = any;
    export type ResponseError = SspCourseDto[];
  }
  /**
   * No description
   * @tags Single Purchase Page
   * @name SinglePurchasePageControllerGetClasses
   * @request GET:/single-purchase-page/classes
   */
  export namespace SinglePurchasePageControllerGetClasses {
    export type RequestParams = {};
    export type RequestQuery = {
      /** The search query */
      search?: string;
      /**
       * The course ID
       * @example 1
       */
      courseId: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = any;
    export type ResponseError = SspClassDto[];
  }
  /**
   * No description
   * @tags Single Purchase Page
   * @name SinglePurchasePageControllerEnroll
   * @summary Enroll student to course [endpoint for parent/guardian]
   * @request POST:/single-purchase-page/enroll
   * @secure
   */
  export namespace SinglePurchasePageControllerEnroll {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SppStudentEnrollDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = any;
    export type ResponseError = StatusDto;
  }
  /**
   * No description
   * @tags Single Purchase Page
   * @name SinglePurchasePageControllerCreateUser
   * @summary Create user
   * @request POST:/single-purchase-page/users
   */
  export namespace SinglePurchasePageControllerCreateUser {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SspCreateUserDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = any;
    export type ResponseError = SspUserDto;
  }
}

export namespace ILetterlyAdministrator {
  /**
   * No description
   * @tags Organizations
   * @name OrganizationControllerCreate
   * @summary Create a new organization
   * @request POST:/letterly-administrator/organizations
   * @secure
   */
  export namespace OrganizationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOrganizationDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = OrganizationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations
   * @name OrganizationControllerFindAll
   * @summary Get all organizations
   * @request GET:/letterly-administrator/organizations
   * @secure
   */
  export namespace OrganizationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      isTemplate?: boolean;
      active?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: OrganizationDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations
   * @name OrganizationControllerFindOne
   * @summary Get a organization by id or slug
   * @request GET:/letterly-administrator/organizations/{id}
   * @secure
   */
  export namespace OrganizationControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = OrganizationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations
   * @name OrganizationControllerUpdateAdmin
   * @summary Update a organization by admin / local admin
   * @request PATCH:/letterly-administrator/organizations/{id}
   * @secure
   */
  export namespace OrganizationControllerUpdateAdmin {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOrganizationAdminDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = OrganizationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations
   * @name OrganizationControllerRemove
   * @summary Delete a organization by letterly administrator
   * @request DELETE:/letterly-administrator/organizations/{id}
   * @secure
   */
  export namespace OrganizationControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations
   * @name OrganizationControllerUpdateByLetterlyAdmin
   * @summary Update a organization by letterly administrator
   * @request PATCH:/letterly-administrator/organizations/super-admin/{id}
   * @secure
   */
  export namespace OrganizationControllerUpdateByLetterlyAdmin {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOrganizationLetterlyAdminDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = OrganizationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations, Common
   * @name OrganizationCategoryControllerFindAll
   * @summary Get all organization categories
   * @request GET:/letterly-administrator/static/organization-categories
   */
  export namespace OrganizationCategoryControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: OrganizationCategoryDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations, Common
   * @name OrganizationRubricNamesControllerFindAll
   * @summary Get all global rubric names available for all organizations
   * @request GET:/letterly-administrator/static/organization-rubric-names
   */
  export namespace OrganizationRubricNamesControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: RubricNameDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Organizations, Configurations
   * @name ConfigurationControllerFindOne
   * @summary Get a configuration for organization
   * @request GET:/letterly-administrator/organizations/{organization}/configurations
   * @secure
   */
  export namespace ConfigurationControllerFindOne {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ConfigurationDto;
    export type ResponseError = void;
  }
  /**
   * No description
   * @tags Organizations, Configurations
   * @name ConfigurationControllerUpdate
   * @summary Update a configuration
   * @request PUT:/letterly-administrator/organizations/{organization}/configurations/{id}
   * @secure
   */
  export namespace ConfigurationControllerUpdate {
    export type RequestParams = {
      /** Configuration ID */
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateConfigurationDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ConfigurationDto;
    export type ResponseError = void;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerFindUsers
   * @summary Get global list of users from all organizations
   * @request GET:/letterly-administrator/users
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerFindUsers {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /**
       * Whether to include email verified users
       * @default null
       */
      emailVerified?: boolean;
      /**
       * Whether to include phone verified users
       * @default null
       */
      phoneVerified?: boolean;
      /**
       * Whether to include active users
       * @default null
       */
      active?: boolean;
      /** The organization to filter by */
      organizationId?: number;
      /** The first name to filter by */
      firstName?: string;
      /** The last name to filter by */
      lastName?: string;
      /** The email to filter by */
      email?: string;
      /** The phone to filter by */
      phone?: string;
      /** The user type to filter by */
      userTypeId?: number;
      /** The user role type to filter by. Use 0 to filter users without a role. */
      userRoleTypeId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AdminUserDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerCreate
   * @summary Create user
   * @request POST:/letterly-administrator/users
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = AdminCreateUserDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerCreateRelationship
   * @summary Create user relationship
   * @request POST:/letterly-administrator/users/{userId}/relationship
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerCreateRelationship {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminCreateUserRelationshipDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerFindOne
   * @summary Get user details
   * @request GET:/letterly-administrator/users/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerFindOne {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerUpdate
   * @summary Update user details
   * @request PATCH:/letterly-administrator/users/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerUpdate {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminUpdateUserDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerSetEnabled
   * @summary Set user enabled or disabled
   * @request POST:/letterly-administrator/users/set-enabled/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerSetEnabled {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = {
      /** Whether to enable or disable the user */
      enabled?: boolean;
    };
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerResetPassword
   * @summary Reset user password
   * @request POST:/letterly-administrator/users/reset-password/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerResetPassword {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerSetPasswordExpired
   * @summary Set user password expired
   * @request POST:/letterly-administrator/users/expire-password/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerSetPasswordExpired {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerSetPassword
   * @summary Set user password
   * @request POST:/letterly-administrator/users/set-password/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerSetPassword {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminPasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerForceLogout
   * @summary Force logout user
   * @request POST:/letterly-administrator/users/force-logout/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerForceLogout {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerResetAccessCode
   * @summary Reset user access code
   * @request POST:/letterly-administrator/users/reset-access-code/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerResetAccessCode {
    export type RequestParams = {
      /** User ID */
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminAccessCodeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerRemoveAccessCode
   * @summary Remove user access code
   * @request POST:/letterly-administrator/users/remove-access-code/{userId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerRemoveAccessCode {
    export type RequestParams = {
      /** User ID */
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerCreateUserGuardian
   * @summary Create user guardian as administrator
   * @request POST:/letterly-administrator/users/{userId}/guardian
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerCreateUserGuardian {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateUserGuardianDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserGuardianDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerUpdateUserGuardian
   * @summary Update user guardian as administrator
   * @request PATCH:/letterly-administrator/users/{userId}/guardian/{guardianId}
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerUpdateUserGuardian {
    export type RequestParams = {
      userId: number;
      guardianId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserGuardianDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserGuardianDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerGrantLetterlyAdmin
   * @summary Grant Letterly administrator privileges
   * @request POST:/letterly-administrator/users/{userId}/grant-letterly-admin
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerGrantLetterlyAdmin {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerGrantLocalSuperAdmin
   * @summary Grant Local Super Administrator privileges
   * @request POST:/letterly-administrator/users/{userId}/grant-local-super-admin
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerGrantLocalSuperAdmin {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerGrantLocalAdmin
   * @summary Grant Local Administrator privileges
   * @request POST:/letterly-administrator/users/{userId}/grant-local-admin
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerGrantLocalAdmin {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name LetterlyAdministratorUserControllerForceSetVerifiedAttributes
   * @summary Force set verified attributes
   * @request POST:/letterly-administrator/users/{userId}/force-set-verified-attributes
   * @secure
   */
  export namespace LetterlyAdministratorUserControllerForceSetVerifiedAttributes {
    export type RequestParams = {
      userId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminVerifyAttributeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dashboard
   * @name LetterlyAdministratorControllerGetLetterlyAdministratorDashboard
   * @summary Get dashboard data for letterly administrator
   * @request GET:/letterly-administrator/dashboard
   * @secure
   */
  export namespace LetterlyAdministratorControllerGetLetterlyAdministratorDashboard {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdministratorDashboardDto;
    export type ResponseError = any;
  }
}

export namespace IOrganization {
  /**
   * No description
   * @tags Configurations
   * @name ConfigurationGlobalControllerFindOne
   * @summary Get a global configuration for organization
   * @request GET:/{organization}/configuration
   */
  export namespace ConfigurationGlobalControllerFindOne {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ConfigurationGlobalDto;
    export type ResponseError = void;
  }
  /**
   * No description
   * @tags Mux
   * @name MuxControllerGetSigningKeys
   * @summary Get Mux signing keys for JWT generation
   * @request GET:/{organization}/mux/signing-keys
   * @secure
   */
  export namespace MuxControllerGetSigningKeys {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = {
      keyId?: string;
      keySecret?: string;
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentsControllerCreateExternalDocument
   * @summary Create an external document (link or video)
   * @request POST:/{organization}/documents/external
   * @secure
   */
  export namespace DocumentsControllerCreateExternalDocument {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateExternalDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentsControllerUploadFile
   * @summary Upload a new document
   * @request POST:/{organization}/documents/internal
   * @secure
   */
  export namespace DocumentsControllerUploadFile {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateUploadDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentsControllerFindAll
   * @summary Get all documents
   * @request GET:/{organization}/documents
   * @secure
   */
  export namespace DocumentsControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentsControllerGetDocument
   * @request GET:/{organization}/documents/direct/{id}
   * @secure
   */
  export namespace DocumentsControllerGetDocument {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentsControllerGetLink
   * @request GET:/{organization}/documents/link/{id}
   * @secure
   */
  export namespace DocumentsControllerGetLink {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentsControllerUploadFileToAssignment
   * @summary Upload file to assignment
   * @request POST:/{organization}/documents/upload-file-to-assignment
   * @secure
   */
  export namespace DocumentsControllerUploadFileToAssignment {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = {
      assignmentId?: number;
      /** @format binary */
      file?: File;
    };
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents, Common
   * @name DocumentTypeControllerFindAll
   * @summary Get all document types
   * @request GET:/{organization}/document-types
   * @secure
   */
  export namespace DocumentTypeControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentLinkStatusTypeControllerFindAll
   * @summary Get all document link status types
   * @request GET:/{organization}/document-link-status-types
   */
  export namespace DocumentLinkStatusTypeControllerFindAll {
    export type RequestParams = {
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentLinkStatusTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents, Common
   * @name DocumentAccessPermissionControllerFindAll
   * @summary Get all document access permissions
   * @request GET:/{organization}/document-access-permissions
   */
  export namespace DocumentAccessPermissionControllerFindAll {
    export type RequestParams = {
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentAccessPermissionDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Document Publish
   * @name DocumentsPublishControllerPublishDocument
   * @summary Publish document to WordPress
   * @request POST:/{organization}/document-publish/{id}
   * @secure
   */
  export namespace DocumentsPublishControllerPublishDocument {
    export type RequestParams = {
      /**
       * Document or submission ID
       * @example "1"
       */
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = DocumentPublishDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Document Publish
   * @name DocumentsPublishControllerUpdateDocument
   * @summary Update published document on WordPress
   * @request POST:/{organization}/document-publish/{id}/update
   * @secure
   */
  export namespace DocumentsPublishControllerUpdateDocument {
    export type RequestParams = {
      /**
       * Document or submission ID
       * @example "1"
       */
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = DocumentPublishDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents Likes
   * @name DocumentsLikeControllerGetLikeSummary
   * @summary Get document like summary
   * @request GET:/{organization}/documents-likes/{documentId}
   */
  export namespace DocumentsLikeControllerGetLikeSummary {
    export type RequestParams = {
      documentId: number;
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /** WordPress token */
      "x-wordpress-token"?: string;
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents Likes
   * @name DocumentsLikeControllerLikeDocument
   * @summary Like a document
   * @request POST:/{organization}/documents-likes/{documentId}/like
   */
  export namespace DocumentsLikeControllerLikeDocument {
    export type RequestParams = {
      documentId: number;
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /** WordPress token */
      "x-wordpress-token"?: string;
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerFindAllTypes
   * @summary Get all document tag types
   * @request GET:/{organization}/document-tags/types
   * @secure
   */
  export namespace DocumentTagControllerFindAllTypes {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentTagTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerCreateType
   * @summary Create a new document tag type
   * @request POST:/{organization}/document-tags/types
   * @secure
   */
  export namespace DocumentTagControllerCreateType {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateDocumentTagTypeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = DocumentTagTypeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerUpdateType
   * @summary Update a document tag type
   * @request PATCH:/{organization}/document-tags/types/{id}
   * @secure
   */
  export namespace DocumentTagControllerUpdateType {
    export type RequestParams = {
      /**
       * Document Tag Type ID
       * @example "1"
       */
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateDocumentTagTypeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = DocumentTagTypeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerRemoveType
   * @summary Delete a document tag type
   * @request DELETE:/{organization}/document-tags/types/{id}
   * @secure
   */
  export namespace DocumentTagControllerRemoveType {
    export type RequestParams = {
      /**
       * Document Tag Type ID
       * @example "1"
       */
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerFindAllFieldTypes
   * @summary Get all field types
   * @request GET:/{organization}/document-tags/static/field-types
   * @secure
   */
  export namespace DocumentTagControllerFindAllFieldTypes {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentTagFieldTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerFindAllAttributeDataTypes
   * @summary Get all attribute data types
   * @request GET:/{organization}/document-tags/static/attribute-data-types
   * @secure
   */
  export namespace DocumentTagControllerFindAllAttributeDataTypes {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentTagAttributeDataTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerFindAllKeywordTypes
   * @summary Get all keyword types
   * @request GET:/{organization}/document-tags/static/keyword-types
   * @secure
   */
  export namespace DocumentTagControllerFindAllKeywordTypes {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentTagKeywordTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerFindAllTypeScopes
   * @summary Get all document tag type scopes
   * @request GET:/{organization}/document-tags/static/type-scopes
   * @secure
   */
  export namespace DocumentTagControllerFindAllTypeScopes {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: DocumentTagTypeScopeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents
   * @name DocumentTagControllerFindAllByOwnerId
   * @summary Get all document tags by owner ID and document link type
   * @request GET:/{organization}/document-tags/{id}
   * @secure
   */
  export namespace DocumentTagControllerFindAllByOwnerId {
    export type RequestParams = {
      /**
       * Owner ID
       * @example "1"
       */
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /**
       * Document Link ID Type
       * @example "1"
       */
      documentLinkIdTypeId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents Multipart
   * @name DocumentMultipartControllerInitiateUpload
   * @summary Initiate a multipart upload
   * @request POST:/{organization}/documents-multipart/initiate
   * @secure
   */
  export namespace DocumentMultipartControllerInitiateUpload {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = InitiateUploadDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = InitiateUploadResponseDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents Multipart
   * @name DocumentMultipartControllerCompleteUpload
   * @summary Complete a multipart upload
   * @request POST:/{organization}/documents-multipart/complete
   * @secure
   */
  export namespace DocumentMultipartControllerCompleteUpload {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CompleteUploadDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = CompleteUploadResponseDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents Multipart
   * @name DocumentMultipartControllerAbortUpload
   * @summary Abort a multipart upload
   * @request POST:/{organization}/documents-multipart/abort
   * @secure
   */
  export namespace DocumentMultipartControllerAbortUpload {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AbortUploadDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AbortUploadResponseDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Documents Multipart
   * @name DocumentMultipartControllerRemoveUpload
   * @summary Remove a multipart upload
   * @request DELETE:/{organization}/documents-multipart/remove/{id}
   * @secure
   */
  export namespace DocumentMultipartControllerRemoveUpload {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerFindFilteredForAdmin
   * @summary Get all assignments for admin
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin
   * @secure
   */
  export namespace AssignmentControllerFindFilteredForAdmin {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /**
       * Comma-separated list of includes: status, latestSubmission, latestFeedback, progress, class
       * @example "status,latestSubmission"
       */
      include?: string;
      /** Filter by specific assignment ID */
      assignmentId?: number;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      lastUpdatedDateFrom?: string;
      lastUpdatedDateTo?: string;
      createdAtFrom?: string;
      createdAtTo?: string;
      assignmentType?: number[];
      assignmentOverallStatusType?: number[];
      classTopic?: number[];
      class?: a[][];
      student?: a[][];
      coach?: a[][];
      dueDateWeek?: number[];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerCreate
   * @summary Create new assignment
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin
   * @secure
   */
  export namespace AssignmentControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateAdminAssignmentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerClone
   * @summary Clone assignment
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin/clone
   * @secure
   */
  export namespace AssignmentControllerClone {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = CloneAssignmentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerAdminUpdate
   * @summary Update assignment
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin/{id}
   * @secure
   */
  export namespace AssignmentControllerAdminUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAdminAssignmentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerDelete
   * @summary Delete assignment
   * @request DELETE:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin/{id}
   * @secure
   */
  export namespace AssignmentControllerDelete {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerFindFilteredForStudent
   * @summary Get all assignments for student
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student
   * @secure
   */
  export namespace AssignmentControllerFindFilteredForStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Optional include tokens; ignored for this endpoint */
      include?: string;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      assignmentStatus?: a[][];
      assignmentProgress?: a[][];
      assignmentType?: a[][];
      classTopic?: a[][];
      student?: a[][];
      coach?: a[][];
      class?: a[][];
      dueDateWeek?: a[][];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerFindFilteredForStudentGroupDaily
   * @summary Get all assignments for student grouped daily
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/group-daily
   * @secure
   */
  export namespace AssignmentControllerFindFilteredForStudentGroupDaily {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      dueDateFrom: string;
      dueDateTo: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentsByDateDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerFindFilteredForCoach
   * @summary Get all assignments of each student for coach
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/coach
   * @secure
   */
  export namespace AssignmentControllerFindFilteredForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Optional include tokens; ignored for this endpoint */
      include?: string;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      assignmentStatus?: a[][];
      assignmentProgress?: a[][];
      assignmentType?: a[][];
      classTopic?: a[][];
      student?: a[][];
      coach?: a[][];
      class?: a[][];
      dueDateWeek?: a[][];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerFindDistinctForCoach
   * @summary Get all distinct assignments for coach
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/coach/distinct
   * @secure
   */
  export namespace AssignmentControllerFindDistinctForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerFindFilteredForCoachGroupDaily
   * @summary Get all assignments for coach grouped daily
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/coach/group-daily
   * @secure
   */
  export namespace AssignmentControllerFindFilteredForCoachGroupDaily {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      dueDateFrom: string;
      dueDateTo: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentsByDateDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerFindOneForStudent
   * @summary Get one assignment for student
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}
   * @secure
   */
  export namespace AssignmentControllerFindOneForStudent {
    export type RequestParams = {
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerUpdate
   * @summary Update an assignment
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}
   * @secure
   */
  export namespace AssignmentControllerUpdate {
    export type RequestParams = {
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UpdateAssignmentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerMarkAsComplete
   * @summary Mark an assignment as complete
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}/mark-as-complete
   * @secure
   */
  export namespace AssignmentControllerMarkAsComplete {
    export type RequestParams = {
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerResetAssignment
   * @summary Reset an assignment
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}/reset
   * @secure
   */
  export namespace AssignmentControllerResetAssignment {
    export type RequestParams = {
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerUploadFiles
   * @summary Upload files to assignment
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{id}/upload-files
   * @secure
   */
  export namespace AssignmentControllerUploadFiles {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadAssetDocumentsDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = DocumentDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Assignments
   * @name AssignmentControllerLinkDocument
   * @summary Link document to assignment
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{id}/link-document
   * @secure
   */
  export namespace AssignmentControllerLinkDocument {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = LinkDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerFindOne
   * @summary Get a single submission
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}
   * @secure
   */
  export namespace SubmissionControllerFindOne {
    export type RequestParams = {
      /** Submission ID */
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerFindAllByAssignment
   * @summary Get all submissions for an assignment
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions
   * @secure
   */
  export namespace SubmissionControllerFindAllByAssignment {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerFindSubmissionsWithoutFeedback
   * @summary Get all submissions without feedback
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/without-feedback
   * @secure
   */
  export namespace SubmissionControllerFindSubmissionsWithoutFeedback {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerCreate
   * @summary Create a new submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/create
   * @secure
   */
  export namespace SubmissionControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerUpdate
   * @summary Update a submission
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/update
   * @secure
   */
  export namespace SubmissionControllerUpdate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UpdateSubmissionDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerSubmit
   * @summary Submit a submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/submit
   * @secure
   */
  export namespace SubmissionControllerSubmit {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = SubmitSubmissionDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerReprocess
   * @summary Reprocess a submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/reprocess
   * @secure
   */
  export namespace SubmissionControllerReprocess {
    export type RequestParams = {
      /** Submission ID */
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerUploadFile
   * @summary Upload file to submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/upload-file
   * @secure
   */
  export namespace SubmissionControllerUploadFile {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UploadAssetDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = DocumentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerUploadVideo
   * @summary Upload video for a submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video
   * @secure
   */
  export namespace SubmissionControllerUploadVideo {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UploadVideoDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionVideoDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerGetVideo
   * @summary Get video for a submission
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video
   * @secure
   */
  export namespace SubmissionControllerGetVideo {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionVideoDto;
    export type ResponseError = void;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerCommitVideoSubmission
   * @summary Commit video submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/commit
   * @secure
   */
  export namespace SubmissionControllerCommitVideoSubmission {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SubmissionDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerDeleteVideo
   * @summary Delete video from submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/delete
   * @secure
   */
  export namespace SubmissionControllerDeleteVideo {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerGetVideoComments
   * @summary Get all comments for a video submission
   * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments
   * @secure
   */
  export namespace SubmissionControllerGetVideoComments {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = VideoCommentDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerAddVideoComment
   * @summary Add a comment to a video submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments
   * @secure
   */
  export namespace SubmissionControllerAddVideoComment {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = CreateVideoCommentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = VideoCommentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerUpdateVideoComment
   * @summary Update a video comment
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}
   * @secure
   */
  export namespace SubmissionControllerUpdateVideoComment {
    export type RequestParams = {
      commentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
      id: string;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UpdateVideoCommentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = VideoCommentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerDeleteVideoComment
   * @summary Delete a video comment
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}/delete
   * @secure
   */
  export namespace SubmissionControllerDeleteVideoComment {
    export type RequestParams = {
      commentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
      id: string;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerAddStudentVideoComment
   * @summary Add a student comment to a video submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/student
   * @secure
   */
  export namespace SubmissionControllerAddStudentVideoComment {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = CreateVideoCommentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = VideoCommentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerUpdateStudentVideoComment
   * @summary Update a student comment on a video submission
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}/student
   * @secure
   */
  export namespace SubmissionControllerUpdateStudentVideoComment {
    export type RequestParams = {
      id: number;
      commentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UpdateVideoCommentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = VideoCommentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionControllerDeleteStudentVideoComment
   * @summary Delete a student comment from a video submission
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}/student/delete
   * @secure
   */
  export namespace SubmissionControllerDeleteStudentVideoComment {
    export type RequestParams = {
      id: number;
      commentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerGetKnowledgePoints
   * @summary Get all knowledge points of organization grouped by knowledge point classification
   * @request GET:/{organization}/assignments/knowledge-points
   * @secure
   */
  export namespace GlobalAssignmentControllerGetKnowledgePoints {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointGroupedDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindAllForStudent
   * @summary Get all assignments for student
   * @request GET:/{organization}/assignments/student
   * @secure
   */
  export namespace GlobalAssignmentControllerFindAllForStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Optional include tokens; ignored for this endpoint */
      include?: string;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      assignmentStatus?: a[][];
      assignmentProgress?: a[][];
      assignmentType?: a[][];
      classTopic?: a[][];
      student?: a[][];
      coach?: a[][];
      class?: a[][];
      dueDateWeek?: a[][];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindAllForStudentMenu
   * @summary Get assignments for student menu
   * @request GET:/{organization}/assignments/student/menu
   * @secure
   */
  export namespace GlobalAssignmentControllerFindAllForStudentMenu {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentInMenuDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindByIdForStudent
   * @summary Get assignment details by id
   * @request GET:/{organization}/assignments/student/details/{id}
   * @secure
   */
  export namespace GlobalAssignmentControllerFindByIdForStudent {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDetailsDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindAllForCoach
   * @summary Get all assignments for coach
   * @request GET:/{organization}/assignments/coach
   * @secure
   */
  export namespace GlobalAssignmentControllerFindAllForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Optional include tokens; ignored for this endpoint */
      include?: string;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      assignmentStatus?: a[][];
      assignmentProgress?: a[][];
      assignmentType?: a[][];
      classTopic?: a[][];
      student?: a[][];
      coach?: a[][];
      class?: a[][];
      dueDateWeek?: a[][];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindAllForAdmin
   * @summary Get all assignments for admin
   * @request GET:/{organization}/assignments/admin
   * @secure
   */
  export namespace GlobalAssignmentControllerFindAllForAdmin {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /**
       * Comma-separated list of includes: status, latestSubmission, latestFeedback, progress, class
       * @example "status,latestSubmission"
       */
      include?: string;
      /** Filter by specific assignment ID */
      assignmentId?: number;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      lastUpdatedDateFrom?: string;
      lastUpdatedDateTo?: string;
      createdAtFrom?: string;
      createdAtTo?: string;
      assignmentType?: number[];
      assignmentOverallStatusType?: number[];
      classTopic?: number[];
      class?: a[][];
      student?: a[][];
      coach?: a[][];
      dueDateWeek?: number[];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindByIdForAdmin
   * @summary Get assignment details by id for admin users
   * @request GET:/{organization}/assignments/{id}
   * @secure
   */
  export namespace GlobalAssignmentControllerFindByIdForAdmin {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      studentId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerGetAssignmentOverviewForAdmin
   * @summary Get assignment overview for admin users
   * @request GET:/{organization}/assignments/admin/{id}/overview
   * @secure
   */
  export namespace GlobalAssignmentControllerGetAssignmentOverviewForAdmin {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      studentId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminAssignmentOverviewDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindAllForAdminCoachView
   * @summary Get all assignments for admin in coach-like view format
   * @request GET:/{organization}/assignments/admin/coach-view
   * @secure
   */
  export namespace GlobalAssignmentControllerFindAllForAdminCoachView {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Optional include tokens; ignored for this endpoint */
      include?: string;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      assignmentStatus?: a[][];
      assignmentProgress?: a[][];
      assignmentType?: a[][];
      classTopic?: a[][];
      student?: a[][];
      coach?: a[][];
      class?: a[][];
      dueDateWeek?: a[][];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindAllByStatus
   * @summary Get all assignments for admin by status
   * @request GET:/{organization}/assignments/admin/status
   * @secure
   */
  export namespace GlobalAssignmentControllerFindAllByStatus {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /**
       * Comma-separated list of includes: status, latestSubmission, latestFeedback, progress, class
       * @example "status,latestSubmission"
       */
      include?: string;
      /** Filter by specific assignment ID */
      assignmentId?: number;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      lastUpdatedDateFrom?: string;
      lastUpdatedDateTo?: string;
      createdAtFrom?: string;
      createdAtTo?: string;
      assignmentType?: number[];
      assignmentOverallStatusType?: number[];
      classTopic?: number[];
      class?: a[][];
      student?: a[][];
      coach?: a[][];
      dueDateWeek?: number[];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AssignmentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * @description Searches for assignments with rich content (highlighting, comments) to help test admin overview modal functionality
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindRichContent
   * @summary Find assignments and submissions with rich content for testing admin modal
   * @request GET:/{organization}/assignments/admin/rich-content
   * @secure
   */
  export namespace GlobalAssignmentControllerFindRichContent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /**
       * Number of results to return
       * @min 1
       * @max 100
       * @default 20
       */
      limit?: number;
      /** Filter by student ID */
      studentId?: number;
      /** Filter by submission type (DRAFT or FEEDBACK) */
      submissionType?: "DRAFT" | "FEEDBACK";
      /**
       * Only show submissions with highlighting/comment data
       * @default false
       */
      withHighlights?: boolean;
      /**
       * Only show submissions from last 30 days
       * @default false
       */
      recent?: boolean;
      /**
       * Search mode: submissions, students, assignments, complete
       * @default "assignments"
       */
      mode?: "submissions" | "students" | "assignments" | "complete";
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = RichContentResultDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindFilteredForStudentGroupDaily
   * @summary Get all assignments for student grouped daily
   * @request GET:/{organization}/assignments/student/group-daily
   * @secure
   */
  export namespace GlobalAssignmentControllerFindFilteredForStudentGroupDaily {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      dueDateFrom: string;
      dueDateTo: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentsByDateDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalAssignmentControllerFindFilteredForCoachGroupDaily
   * @summary Get all assignments for coach grouped daily
   * @request GET:/{organization}/assignments/coach/group-daily
   * @secure
   */
  export namespace GlobalAssignmentControllerFindFilteredForCoachGroupDaily {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      dueDateFrom: string;
      dueDateTo: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AssignmentsByDateDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionFlagControllerSetReadyToBePublishedFlag
   * @summary Set the ready to be published flag for a submission
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/ready-to-be-published
   * @secure
   */
  export namespace SubmissionFlagControllerSetReadyToBePublishedFlag {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UpdateSubmissionToBePublishedDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionFlagControllerSetPlagiarismFlag
   * @summary Set the plagiarism flag for a submission
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/plagiarism
   * @secure
   */
  export namespace SubmissionFlagControllerSetPlagiarismFlag {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UpdateSubmissionPlagiarismDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Submissions
   * @name SubmissionFlagControllerSetPublishingDeniedFlag
   * @summary Set the publishing denied flag for a submission
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/publishing-denied
   * @secure
   */
  export namespace SubmissionFlagControllerSetPublishingDeniedFlag {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
      /**
       * Assignment ID
       * @example 1
       */
      assignmentId: number;
    };
    export type RequestQuery = {
      /**
       * Student ID
       * @example 1
       */
      studentId?: number;
    };
    export type RequestBody = UpdateSubmissionPublishingDeniedDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Types
   * @name RubricTypeControllerCreate
   * @summary Create a new rubric type
   * @request POST:/{organization}/rubric-types
   * @secure
   */
  export namespace RubricTypeControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateRubricTypeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = RubricTypeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Types
   * @name RubricTypeControllerFindAll
   * @summary Get all rubric types
   * @request GET:/{organization}/rubric-types
   * @secure
   */
  export namespace RubricTypeControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      rubricNameId?: a[][];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: RubricTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Types
   * @name RubricTypeControllerFindOne
   * @summary Get a rubric type by id
   * @request GET:/{organization}/rubric-types/{id}
   * @secure
   */
  export namespace RubricTypeControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = RubricTypeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Types
   * @name RubricTypeControllerUpdate
   * @summary Update a rubric type
   * @request PATCH:/{organization}/rubric-types/{id}
   * @secure
   */
  export namespace RubricTypeControllerUpdate {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRubricTypeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = RubricTypeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Types
   * @name RubricTypeControllerRemove
   * @summary Delete a rubric type
   * @request DELETE:/{organization}/rubric-types/{id}
   * @secure
   */
  export namespace RubricTypeControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Names
   * @name RubricNameControllerCreate
   * @summary Create a new rubric name
   * @request POST:/{organization}/rubric-names
   * @secure
   */
  export namespace RubricNameControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateRubricNameDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = RubricNameDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Names
   * @name RubricNameControllerFindAll
   * @summary Get all rubric names
   * @request GET:/{organization}/rubric-names
   * @secure
   */
  export namespace RubricNameControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: RubricNameDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Names
   * @name RubricNameControllerFindOne
   * @summary Get a rubric name by id
   * @request GET:/{organization}/rubric-names/{id}
   * @secure
   */
  export namespace RubricNameControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = RubricNameDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Names
   * @name RubricNameControllerUpdate
   * @summary Update a rubric name
   * @request PATCH:/{organization}/rubric-names/{id}
   * @secure
   */
  export namespace RubricNameControllerUpdate {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRubricNameDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = RubricNameDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Names
   * @name RubricNameControllerRemove
   * @summary Delete a rubric name
   * @request DELETE:/{organization}/rubric-names/{id}
   * @secure
   */
  export namespace RubricNameControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Rubric Names
   * @name RubricNameControllerGetRubricNameByObject
   * @summary Get rubric name by object type and ID
   * @request GET:/{organization}/rubric-names/by-object/{objectType}/{objectId}
   * @secure
   */
  export namespace RubricNameControllerGetRubricNameByObject {
    export type RequestParams = {
      /** Type of the object */
      objectType: "assignment" | "class" | "lesson" | "organization";
      /** ID of the object */
      objectId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Points
   * @name KnowledgePointControllerFindAll
   * @summary Get all knowledge points
   * @request GET:/{organization}/knowledge-points
   * @secure
   */
  export namespace KnowledgePointControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      knowledgePointClassificationId?: a[][];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: KnowledgePointDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Points
   * @name KnowledgePointControllerCreate
   * @summary Create a knowledge point
   * @request POST:/{organization}/knowledge-points
   * @secure
   */
  export namespace KnowledgePointControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateKnowledgePointDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Points
   * @name KnowledgePointControllerFindOne
   * @summary Get a knowledge point by id
   * @request GET:/{organization}/knowledge-points/{id}
   * @secure
   */
  export namespace KnowledgePointControllerFindOne {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Points
   * @name KnowledgePointControllerUpdate
   * @summary Update a knowledge point by id. If you do not pass any of the optional fields (organizationId, classId, classTopicId, assignmentId), KP owners will be removed.
   * @request PATCH:/{organization}/knowledge-points/{id}
   * @secure
   */
  export namespace KnowledgePointControllerUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateKnowledgePointDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Points
   * @name KnowledgePointControllerRemove
   * @summary Delete a knowledge point by id
   * @request DELETE:/{organization}/knowledge-points/{id}
   * @secure
   */
  export namespace KnowledgePointControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Classifications
   * @name KnowledgePointClassificationControllerFindAll
   * @summary Get all knowledge point classifications
   * @request GET:/{organization}/knowledge-point-classifications
   * @secure
   */
  export namespace KnowledgePointClassificationControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: KnowledgePointClassificationDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Classifications
   * @name KnowledgePointClassificationControllerCreate
   * @summary Create a knowledge point classification
   * @request POST:/{organization}/knowledge-point-classifications
   * @secure
   */
  export namespace KnowledgePointClassificationControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateKnowledgePointClassificationDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointClassificationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Classifications
   * @name KnowledgePointClassificationControllerFindOne
   * @summary Get a knowledge point classification by id
   * @request GET:/{organization}/knowledge-point-classifications/{id}
   * @secure
   */
  export namespace KnowledgePointClassificationControllerFindOne {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointClassificationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Classifications
   * @name KnowledgePointClassificationControllerUpdate
   * @summary Update a knowledge point classification by id
   * @request PATCH:/{organization}/knowledge-point-classifications/{id}
   * @secure
   */
  export namespace KnowledgePointClassificationControllerUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateKnowledgePointClassificationDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointClassificationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Classifications
   * @name KnowledgePointClassificationControllerRemove
   * @summary Delete a knowledge point classification by id
   * @request DELETE:/{organization}/knowledge-point-classifications/{id}
   * @secure
   */
  export namespace KnowledgePointClassificationControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalSubmissionControllerFindAll
   * @summary Get all submissions for admin, coach or student. The scope is based on the user type.
   * @request GET:/{organization}/submissions
   * @secure
   */
  export namespace GlobalSubmissionControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      lastUpdatedFrom?: string;
      lastUpdatedTo?: string;
      student?: a[][];
      coach?: a[][];
      classTopic?: a[][];
      class?: a[][];
      classWithProgramCourse?: a[][];
      submissionUsageType?: a[][];
      allowedForPublication?: boolean;
      acceptedForPublication?: boolean;
      completed?: boolean;
      approvedForPublication?: boolean;
      published?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: any[];
    };
    export type ResponseError = any;
  }
  /**
   * @description Returns the current status of assignments for each specified student in a class topic
   * @tags Class Topic Submissions
   * @name ClassTopicSubmissionControllerGetStudentAssignmentStatusMatrix
   * @summary Get assignment status matrix for multiple students
   * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/submissions/status-matrix
   * @secure
   */
  export namespace ClassTopicSubmissionControllerGetStudentAssignmentStatusMatrix {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
      /**
       * Class Topic ID
       * @example 1
       */
      classTopicId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = StudentAssignmentStatusMatrixRequestDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StudentAssignmentStatusMatrixResponseDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Owners
   * @name KnowledgePointOwnerControllerFindAll
   * @summary Get all knowledge point owners
   * @request GET:/{organization}/knowledge-point-owners
   * @secure
   */
  export namespace KnowledgePointOwnerControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      knowledgePointClassificationId?: a[][];
      organizationId?: a[][];
      classId?: a[][];
      classTopicId?: a[][];
      assignmentId?: a[][];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: KnowledgePointRelationDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Owners
   * @name KnowledgePointOwnerControllerCreate
   * @summary Create a knowledge point owner
   * @request POST:/{organization}/knowledge-point-owners
   * @secure
   */
  export namespace KnowledgePointOwnerControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateKnowledgePointOwnerDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointRelationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Owners
   * @name KnowledgePointOwnerControllerFindOne
   * @summary Get a knowledge point owner by id
   * @request GET:/{organization}/knowledge-point-owners/{id}
   * @secure
   */
  export namespace KnowledgePointOwnerControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = KnowledgePointRelationDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Owners
   * @name KnowledgePointOwnerControllerRemove
   * @summary Delete a knowledge point by id
   * @request DELETE:/{organization}/knowledge-point-owners/{id}
   * @secure
   */
  export namespace KnowledgePointOwnerControllerRemove {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Knowledge Point Owners
   * @name KnowledgePointOwnerControllerCopy
   * @summary Copy a knowledge point relations from organization, class, lesson or assignment
   * @request POST:/{organization}/knowledge-point-owners/copy
   * @secure
   */
  export namespace KnowledgePointOwnerControllerCopy {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CopyKnowledgePointOwnersDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalClassesControllerFindAllForAdmin
   * @summary Get all classes for admin
   * @request GET:/{organization}/classes/admin
   * @secure
   */
  export namespace GlobalClassesControllerFindAllForAdmin {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archived?: boolean;
      deleted?: boolean;
      sortType?: CLASS_SORT_TYPE;
      courseId?: number[];
      coachId?: number;
      isTemplate?: boolean;
      classId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalClassesControllerGetAssignmentCountsByType
   * @summary Get assignment counts by type for a class
   * @request GET:/{organization}/classes/{classId}/assignment-counts
   * @secure
   */
  export namespace GlobalClassesControllerGetAssignmentCountsByType {
    export type RequestParams = {
      classId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name GlobalClassTopicControllerFindAllForAdmin
   * @summary Get all class topics (lessons) for admin
   * @request GET:/{organization}/class-topics/admin
   * @secure
   */
  export namespace GlobalClassTopicControllerFindAllForAdmin {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archive?: boolean;
      sortType?: CLASS_TOPIC_SORT_TYPE;
      coachId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassTopicDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerCreate
   * @summary Create a new class
   * @request POST:/{organization}/classes
   * @secure
   */
  export namespace ClassControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateClassDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerFindAll
   * @summary Get all classes
   * @request GET:/{organization}/classes
   * @secure
   */
  export namespace ClassControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archived?: boolean;
      deleted?: boolean;
      sortType?: CLASS_SORT_TYPE;
      courseId?: number[];
      coachId?: number;
      isTemplate?: boolean;
      classId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerFindAllForStudent
   * @summary Get all classes for student
   * @request GET:/{organization}/classes/student
   * @secure
   */
  export namespace ClassControllerFindAllForStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archived?: boolean;
      deleted?: boolean;
      sortType?: CLASS_SORT_TYPE;
      courseId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerFindAllForStudentMenu
   * @summary Get all classes for student menu
   * @request GET:/{organization}/classes/student/menu
   * @secure
   */
  export namespace ClassControllerFindAllForStudentMenu {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassInMenuDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerFindAllSubscriptionProgramClasses
   * @summary Get all classes in subscription programs (regardless of enrollment)
   * @request GET:/{organization}/classes/student/subscription
   * @secure
   */
  export namespace ClassControllerFindAllSubscriptionProgramClasses {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerGetSubscriptionStatus
   * @summary Check if user has active subscription in organization
   * @request GET:/{organization}/classes/student/subscription/status
   * @secure
   */
  export namespace ClassControllerGetSubscriptionStatus {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = {
      hasSubscription?: boolean;
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerFindAvailableForStudent
   * @summary Get all available classes for student (not enrolled)
   * @request GET:/{organization}/classes/student/{id}/available
   * @secure
   */
  export namespace ClassControllerFindAvailableForStudent {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerFindAllForCoach
   * @summary Get all classes for coach
   * @request GET:/{organization}/classes/coach
   * @secure
   */
  export namespace ClassControllerFindAllForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archived?: boolean;
      deleted?: boolean;
      sortType?: CLASS_SORT_TYPE;
      courseId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerFindOne
   * @summary Get a class by id
   * @request GET:/{organization}/classes/{id}
   * @secure
   */
  export namespace ClassControllerFindOne {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerUpdate
   * @summary Update a class
   * @request PATCH:/{organization}/classes/{id}
   * @secure
   */
  export namespace ClassControllerUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateClassDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerRemove
   * @summary Delete a class
   * @request DELETE:/{organization}/classes/{id}
   * @secure
   */
  export namespace ClassControllerRemove {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerUploadFile
   * @summary Upload file to class
   * @request POST:/{organization}/classes/{id}/upload-file
   * @secure
   */
  export namespace ClassControllerUploadFile {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadAssetDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = DocumentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerGetStudentsForClass
   * @summary Get students enrolled in a class
   * @request GET:/{organization}/classes/{id}/students
   * @secure
   */
  export namespace ClassControllerGetStudentsForClass {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SimpleUserDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Classes
   * @name ClassControllerLinkDocument
   * @summary Link document to class
   * @request POST:/{organization}/classes/{id}/link-document
   * @secure
   */
  export namespace ClassControllerLinkDocument {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = LinkDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerCreate
   * @summary Create a new class topic
   * @request POST:/{organization}/classes/{classId}/class-topics
   * @secure
   */
  export namespace ClassTopicControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateClassTopicDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassTopicDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerFindAll
   * @summary Get all class topics
   * @request GET:/{organization}/classes/{classId}/class-topics
   * @secure
   */
  export namespace ClassTopicControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archive?: boolean;
      sortType?: CLASS_TOPIC_SORT_TYPE;
      coachId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassTopicDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerFindAllForStudent
   * @summary Get all ClassTopics for student
   * @request GET:/{organization}/classes/{classId}/class-topics/student
   * @secure
   */
  export namespace ClassTopicControllerFindAllForStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archive?: boolean;
      sortType?: CLASS_TOPIC_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassTopicDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerFindAllForCoach
   * @summary Get all ClassTopics for coach
   * @request GET:/{organization}/classes/{classId}/class-topics/coach
   * @secure
   */
  export namespace ClassTopicControllerFindAllForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archive?: boolean;
      sortType?: CLASS_TOPIC_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ClassTopicDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerFindOne
   * @summary Get a class topic by id
   * @request GET:/{organization}/classes/{classId}/class-topics/{id}
   * @secure
   */
  export namespace ClassTopicControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassTopicDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerUpdate
   * @summary Update a class topic
   * @request PATCH:/{organization}/classes/{classId}/class-topics/{id}
   * @secure
   */
  export namespace ClassTopicControllerUpdate {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateClassTopicDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ClassTopicDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerRemove
   * @summary Delete a class topic
   * @request DELETE:/{organization}/classes/{classId}/class-topics/{id}
   * @secure
   */
  export namespace ClassTopicControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerUploadFile
   * @summary Upload file to class topic
   * @request POST:/{organization}/classes/{classId}/class-topics/{id}/upload-file
   * @secure
   */
  export namespace ClassTopicControllerUploadFile {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadAssetDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = DocumentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Class Topics
   * @name ClassTopicControllerLinkDocument
   * @summary Link document to class topic (lesson)
   * @request POST:/{organization}/classes/{classId}/class-topics/{id}/link-document
   * @secure
   */
  export namespace ClassTopicControllerLinkDocument {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
      /**
       * Class ID
       * @example 1
       */
      classId: number;
    };
    export type RequestQuery = {};
    export type RequestBody = LinkDocumentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Topics
   * @name TopicControllerCreate
   * @summary Create a new topic
   * @request POST:/{organization}/topics
   * @secure
   */
  export namespace TopicControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateTopicDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = TopicDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Topics
   * @name TopicControllerFindAll
   * @summary Get all topics
   * @request GET:/{organization}/topics
   * @secure
   */
  export namespace TopicControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: TopicDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Topics
   * @name TopicControllerFindOne
   * @summary Get a topic by id
   * @request GET:/{organization}/topics/{id}
   * @secure
   */
  export namespace TopicControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = TopicDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Topics
   * @name TopicControllerUpdate
   * @summary Update a topic
   * @request PATCH:/{organization}/topics/{id}
   * @secure
   */
  export namespace TopicControllerUpdate {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTopicDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = TopicDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Topics
   * @name TopicControllerRemove
   * @summary Delete a topic
   * @request DELETE:/{organization}/topics/{id}
   * @secure
   */
  export namespace TopicControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Programs
   * @name ProgramsControllerFindAll
   * @summary Get all programs
   * @request GET:/{organization}/programs
   * @secure
   */
  export namespace ProgramsControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ProgramDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Programs
   * @name ProgramsControllerCreate
   * @summary Create a program
   * @request POST:/{organization}/programs
   * @secure
   */
  export namespace ProgramsControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateProgramDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ProgramDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Programs
   * @name ProgramsControllerFindOne
   * @summary Get a program
   * @request GET:/{organization}/programs/{id}
   * @secure
   */
  export namespace ProgramsControllerFindOne {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ProgramDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Programs
   * @name ProgramsControllerUpdate
   * @summary Update a program
   * @request PATCH:/{organization}/programs/{id}
   * @secure
   */
  export namespace ProgramsControllerUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProgramDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = ProgramDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Programs
   * @name ProgramsControllerDelete
   * @summary Delete a program
   * @request DELETE:/{organization}/programs/{id}
   * @secure
   */
  export namespace ProgramsControllerDelete {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Courses
   * @name CoursesControllerFindAll
   * @summary Get all courses
   * @request GET:/{organization}/courses
   * @secure
   */
  export namespace CoursesControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      programId: string[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: CourseDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Courses
   * @name CoursesControllerFindAllForAdmin
   * @summary Get all courses for admin
   * @request GET:/{organization}/courses/admin
   * @secure
   */
  export namespace CoursesControllerFindAllForAdmin {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      programId?: number[];
      languageId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: CourseDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Courses
   * @name CoursesControllerCreateForAdmin
   * @summary Create a course for admin
   * @request POST:/{organization}/courses/admin
   * @secure
   */
  export namespace CoursesControllerCreateForAdmin {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCourseDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Courses
   * @name CoursesControllerFindOneForAdmin
   * @summary Get a course for admin
   * @request GET:/{organization}/courses/admin/{id}
   * @secure
   */
  export namespace CoursesControllerFindOneForAdmin {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Courses
   * @name CoursesControllerUpdateForAdmin
   * @summary Update a course for admin
   * @request PATCH:/{organization}/courses/admin/{id}
   * @secure
   */
  export namespace CoursesControllerUpdateForAdmin {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCourseDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Courses
   * @name CoursesControllerDeleteForAdmin
   * @summary Delete a course for admin
   * @request DELETE:/{organization}/courses/admin/{id}
   * @secure
   */
  export namespace CoursesControllerDeleteForAdmin {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin enrollment
   * @name AdminEnrollmentControllerFindAllForStudent
   * @summary Get all enrollments for student
   * @request GET:/{organization}/users/enrollment/student/{id}
   * @secure
   */
  export namespace AdminEnrollmentControllerFindAllForStudent {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: any[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin enrollment
   * @name AdminEnrollmentControllerEnrollStudentToCourse
   * @summary Enroll a student to a course
   * @request POST:/{organization}/users/enrollment/course
   * @secure
   */
  export namespace AdminEnrollmentControllerEnrollStudentToCourse {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = EnrollToCourseDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin enrollment
   * @name AdminEnrollmentControllerEnrollStudentToClass
   * @summary Enroll a student to a class
   * @request POST:/{organization}/users/enrollment/class
   * @secure
   */
  export namespace AdminEnrollmentControllerEnrollStudentToClass {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = EnrollToClassDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin enrollment
   * @name AdminEnrollmentControllerEnrollStudentToLesson
   * @summary Enroll a student to a lesson
   * @request POST:/{organization}/users/enrollment/lesson
   * @secure
   */
  export namespace AdminEnrollmentControllerEnrollStudentToLesson {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = EnrollToClassTopicDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin enrollment
   * @name AdminEnrollmentControllerEnrollStudentToAssignment
   * @summary Enroll a student to an assignment
   * @request POST:/{organization}/users/enrollment/assignment
   * @secure
   */
  export namespace AdminEnrollmentControllerEnrollStudentToAssignment {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = EnrollToAssignmentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin enrollment
   * @name AdminEnrollmentControllerRemoveStudentFromClass
   * @summary Suspend a student from a class
   * @request PATCH:/{organization}/users/enrollment/class/suspend
   * @secure
   */
  export namespace AdminEnrollmentControllerRemoveStudentFromClass {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = EnrollToClassDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin enrollment
   * @name AdminEnrollmentControllerRemoveStudentFromCourse
   * @summary Suspend a student from a course
   * @request PATCH:/{organization}/users/enrollment/course/suspend
   * @secure
   */
  export namespace AdminEnrollmentControllerRemoveStudentFromCourse {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = EnrollToCourseDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerFindOne
   * @request GET:/{organization}/users/profile
   * @secure
   */
  export namespace UserControllerFindOne {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = GetUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerUpdate
   * @summary Update user profile
   * @request PATCH:/{organization}/users/profile
   * @secure
   */
  export namespace UserControllerUpdate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = GetUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerLinkGoogleAccount
   * @summary Link Google account
   * @request POST:/{organization}/users/link-google
   * @secure
   */
  export namespace UserControllerLinkGoogleAccount {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = {
      googleToken?: string;
    };
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerUnlinkGoogleAccount
   * @summary Unlink Google account
   * @request POST:/{organization}/users/unlink-google
   * @secure
   */
  export namespace UserControllerUnlinkGoogleAccount {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerFindCoach
   * @summary Get user assigned coach
   * @request GET:/{organization}/users/profile/coach
   * @secure
   */
  export namespace UserControllerFindCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = GetCoachDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerFindAllEffectiveCoaches
   * @summary Get all effective coaches for the user with pagination
   * @request GET:/{organization}/users/profile/coaches
   * @secure
   */
  export namespace UserControllerFindAllEffectiveCoaches {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      userAssignedCoachFirst?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerUpdateFirstLogin
   * @summary Update user first login flag
   * @request PATCH:/{organization}/users/profile/first-login
   * @secure
   */
  export namespace UserControllerUpdateFirstLogin {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerChangePassword
   * @summary Change user password
   * @request POST:/{organization}/users/change-password
   * @secure
   */
  export namespace UserControllerChangePassword {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ChangePasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerResetPassword
   * @summary Reset user password
   * @request POST:/{organization}/users/reset-password
   */
  export namespace UserControllerResetPassword {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ResetPasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerConfirmResetPassword
   * @summary Confirm reset user password
   * @request POST:/{organization}/users/confirm-reset-password
   */
  export namespace UserControllerConfirmResetPassword {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ConfirmResetPasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerAcceptRelation
   * @request GET:/{organization}/users/profile/accept-relation/{hash}
   * @secure
   */
  export namespace UserControllerAcceptRelation {
    export type RequestParams = {
      /** Hash of the user link */
      hash: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerConfirmUserRelation
   * @request GET:/{organization}/users/confirm-user-relation/{hash}
   */
  export namespace UserControllerConfirmUserRelation {
    export type RequestParams = {
      /** Hash of the user link */
      hash: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerChangeEmail
   * @summary Change user email
   * @request POST:/{organization}/users/change-email
   * @secure
   */
  export namespace UserControllerChangeEmail {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ChangeEmailDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerConfirmChangeEmail
   * @summary Confirm change of user email
   * @request POST:/{organization}/users/confirm-change-email
   * @secure
   */
  export namespace UserControllerConfirmChangeEmail {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ConfirmChangeEmailDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerConfirmAccountLostPassword
   * @summary Confirm account lost password
   * @request POST:/{organization}/users/confirm-account-lost-password
   */
  export namespace UserControllerConfirmAccountLostPassword {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ConfirmAccountLostPasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerChangePhone
   * @summary Change user phone number
   * @request POST:/{organization}/users/change-phone
   * @secure
   */
  export namespace UserControllerChangePhone {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ChangePhoneDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerConfirmChangePhone
   * @summary Confirm change of user phone number
   * @request POST:/{organization}/users/confirm-change-phone
   * @secure
   */
  export namespace UserControllerConfirmChangePhone {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ConfirmChangePhoneDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerResetAccessCode
   * @summary Reset user access code
   * @request POST:/{organization}/users/reset-access-code
   * @secure
   */
  export namespace UserControllerResetAccessCode {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerResendEmailConfirmationCode
   * @summary Resend email confirmation code
   * @request POST:/{organization}/users/resend-email-confirmation-code
   * @secure
   */
  export namespace UserControllerResendEmailConfirmationCode {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerResendPhoneConfirmationCode
   * @summary Resend phone confirmation code
   * @request POST:/{organization}/users/resend-phone-confirmation-code
   * @secure
   */
  export namespace UserControllerResendPhoneConfirmationCode {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerSetUserAvatar
   * @summary Set user avatar
   * @request POST:/{organization}/users/upload-avatar
   * @secure
   */
  export namespace UserControllerSetUserAvatar {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = {
      /** @format binary */
      file?: File;
    };
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerGetBilling
   * @summary Get user billing
   * @request GET:/{organization}/users/billing
   * @secure
   */
  export namespace UserControllerGetBilling {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      paid?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserPaymentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerGetUserBilling
   * @summary Get user billing
   * @request GET:/{organization}/users/user-billing
   * @secure
   */
  export namespace UserControllerGetUserBilling {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserBillingDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerGetUserGuardians
   * @summary Get user guardians
   * @request GET:/{organization}/users/guardian
   * @secure
   */
  export namespace UserControllerGetUserGuardians {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserGuardianDto[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerCreateUserGuardian
   * @summary Create user guardian
   * @request POST:/{organization}/users/guardian
   * @secure
   */
  export namespace UserControllerCreateUserGuardian {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateUserGuardianDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserGuardianDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerUpdateUserGuardian
   * @summary Update user guardian
   * @request PATCH:/{organization}/users/guardian/{id}
   * @secure
   */
  export namespace UserControllerUpdateUserGuardian {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserGuardianDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserGuardianDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users
   * @name UserControllerDeleteUserGuardian
   * @summary Delete user guardian
   * @request DELETE:/{organization}/users/guardian/{id}
   * @secure
   */
  export namespace UserControllerDeleteUserGuardian {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags My students
   * @name MyStudentControllerFindMyStudents
   * @summary Get all my students
   * @request GET:/{organization}/coach/my-students
   * @secure
   */
  export namespace MyStudentControllerFindMyStudents {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: MyStudentsDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerListQuestions
   * @summary List questions
   * @request GET:/{organization}/onboarding/questions
   */
  export namespace OnboardingControllerListQuestions {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      userType: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: UserQuestionDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerCreateStudent
   * @summary Create student
   * @request POST:/{organization}/onboarding/student
   */
  export namespace OnboardingControllerCreateStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PostRegisterStudentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerCreateParent
   * @summary Create parent
   * @request POST:/{organization}/onboarding/parent
   */
  export namespace OnboardingControllerCreateParent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PostRegisterParentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerCreateCoach
   * @summary Create coach
   * @request POST:/{organization}/onboarding/coach
   */
  export namespace OnboardingControllerCreateCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PostRegisterCoachDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerCreateAdministrator
   * @summary Create administrator
   * @request POST:/{organization}/onboarding/administrator
   */
  export namespace OnboardingControllerCreateAdministrator {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PostRegisterLocalAdministratorDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerResendConfirmationCodeEmail
   * @summary Resend confirmation code for email
   * @request POST:/{organization}/onboarding/resend-confirmation-code-email
   */
  export namespace OnboardingControllerResendConfirmationCodeEmail {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ResendConfirmationCodeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerResendConfirmationCodePhone
   * @summary Resend confirmation code for phone
   * @request POST:/{organization}/onboarding/resend-confirmation-code-phone
   */
  export namespace OnboardingControllerResendConfirmationCodePhone {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ResendConfirmationCodeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Onboarding
   * @name OnboardingControllerGetDetailsByIdentityCode
   * @summary Get details by identity code
   * @request GET:/{organization}/onboarding/details-by-identity-code
   */
  export namespace OnboardingControllerGetDetailsByIdentityCode {
    export type RequestParams = {
      identityCode: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDetailsByRegistrationCodeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin coach
   * @name AdminCoachControllerFindCoaches
   * @summary Get all coaches
   * @request GET:/{organization}/users/coach
   * @secure
   */
  export namespace AdminCoachControllerFindCoaches {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      classIds?: number[];
      classId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin coach
   * @name AdminCoachControllerCreateCoach
   * @summary Create a coach
   * @request POST:/{organization}/users/coach
   * @secure
   */
  export namespace AdminCoachControllerCreateCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCoachDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminCoachDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin coach
   * @name AdminCoachControllerFindOne
   * @summary Get a coach
   * @request GET:/{organization}/users/coach/{id}
   * @secure
   */
  export namespace AdminCoachControllerFindOne {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminCoachDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin coach
   * @name AdminCoachControllerUpdateCoach
   * @summary Update a coach
   * @request PATCH:/{organization}/users/coach/{id}
   * @secure
   */
  export namespace AdminCoachControllerUpdateCoach {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCoachDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminCoachDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin coach
   * @name AdminCoachControllerDeleteCoach
   * @summary Delete a coach
   * @request DELETE:/{organization}/users/coach/{id}
   * @secure
   */
  export namespace AdminCoachControllerDeleteCoach {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin coach
   * @name AdminCoachControllerFindCoachStudents
   * @summary Get list of students assigned to a coach
   * @request GET:/{organization}/users/coach/{id}/students
   * @secure
   */
  export namespace AdminCoachControllerFindCoachStudents {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AdminCoachStudentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student notes
   * @name AdminStudentNotesControllerFindStudents
   * @summary Get list of students notes
   * @request GET:/{organization}/users/student/notes
   * @secure
   */
  export namespace AdminStudentNotesControllerFindStudents {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      studentId: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: StudentNotesFetchDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student notes
   * @name AdminStudentNotesControllerCreate
   * @summary Create a new student note
   * @request POST:/{organization}/users/student/notes
   * @secure
   */
  export namespace AdminStudentNotesControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateUserNoteDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserNoteDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student notes
   * @name AdminStudentNotesControllerUpdate
   * @summary Update a student note
   * @request PATCH:/{organization}/users/student/notes/{id}
   * @secure
   */
  export namespace AdminStudentNotesControllerUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserNoteDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserNoteDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student notes
   * @name AdminStudentNotesControllerDelete
   * @summary Delete a student note
   * @request DELETE:/{organization}/users/student/notes/{id}
   * @secure
   */
  export namespace AdminStudentNotesControllerDelete {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin user attributes
   * @name AdminUserAttributeControllerFindAll
   * @summary Get list of user attributes
   * @request GET:/{organization}/users/attributes
   * @secure
   */
  export namespace AdminUserAttributeControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 500
       * @default 10
       */
      take?: number;
      search?: string;
      userId: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: UserAttributeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin user attributes
   * @name AdminUserAttributeControllerCreate
   * @summary Create a user attribute
   * @request POST:/{organization}/users/attributes
   * @secure
   */
  export namespace AdminUserAttributeControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateUserAttributeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserAttributeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin user attributes
   * @name AdminUserAttributeControllerUpdate
   * @summary Update a user attribute
   * @request PATCH:/{organization}/users/attributes
   * @secure
   */
  export namespace AdminUserAttributeControllerUpdate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserAttributeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserAttributeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin user attributes
   * @name AdminUserAttributeControllerDeleteUserAttribute
   * @summary Delete a user attribute
   * @request DELETE:/{organization}/users/attributes
   * @secure
   */
  export namespace AdminUserAttributeControllerDeleteUserAttribute {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = DeleteUserAttributeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin user attributes
   * @name AdminUserAttributeControllerFindOne
   * @summary Get a user attribute
   * @request GET:/{organization}/users/attributes/{attributeId}
   * @secure
   */
  export namespace AdminUserAttributeControllerFindOne {
    export type RequestParams = {
      /** Attribute ID */
      attributeId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** User ID */
      userId: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserAttributeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerFindStudents
   * @summary Get list of students
   * @request GET:/{organization}/users/student
   * @secure
   */
  export namespace AdminStudentControllerFindStudents {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      classIds?: number[];
      coachIds?: number[];
      assignmentIds?: number[];
      assignmentStatusIds?: number[];
      userLinkStatus?: number[];
      tutoringClassAssigned?: boolean;
      householdId?: number;
      coachAssigned?: boolean;
      programId?: number;
      courseId?: number;
      classId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AdminStudentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerCreateStudent
   * @summary Create a student
   * @request POST:/{organization}/users/student
   * @secure
   */
  export namespace AdminStudentControllerCreateStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateStudentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminStudentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerFindSiblings
   * @summary Get list of student siblings
   * @request GET:/{organization}/users/student/{id}/siblings
   * @secure
   */
  export namespace AdminStudentControllerFindSiblings {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AdminStudentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerFindOne
   * @summary Get a student
   * @request GET:/{organization}/users/student/{id}
   * @secure
   */
  export namespace AdminStudentControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerUpdateStudent
   * @summary Update a student
   * @request PATCH:/{organization}/users/student/{id}
   * @secure
   */
  export namespace AdminStudentControllerUpdateStudent {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStudentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminStudentDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerDeleteStudent
   * @summary Delete a student
   * @request DELETE:/{organization}/users/student/{id}
   * @secure
   */
  export namespace AdminStudentControllerDeleteStudent {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerAssignCoach
   * @summary Assign a coach to a student
   * @request POST:/{organization}/users/student/assign-coach
   * @secure
   */
  export namespace AdminStudentControllerAssignCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AssignCoachDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin student
   * @name AdminStudentControllerAssignStudentClassCoach
   * @summary Assign a student class coach
   * @request POST:/{organization}/users/student/assign-class-coach
   * @secure
   */
  export namespace AdminStudentControllerAssignStudentClassCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AssignStudentClassCoachDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags User Courses
   * @name UserCourseControllerListUserCourses
   * @summary List user courses
   * @request GET:/{organization}/user-courses
   * @secure
   */
  export namespace UserCourseControllerListUserCourses {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      paid?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: UserCourseDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags User Courses
   * @name UserCourseControllerCreateUserCourse
   * @summary Create user course by course ID
   * @request POST:/{organization}/user-courses
   * @secure
   */
  export namespace UserCourseControllerCreateUserCourse {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserCourseDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags User Courses
   * @name UserCourseControllerListAvailableCourses
   * @summary List courses available for enrollment for a specific student
   * @request GET:/{organization}/user-courses/{studentId}/available
   * @secure
   */
  export namespace UserCourseControllerListAvailableCourses {
    export type RequestParams = {
      studentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: CourseDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags User Courses
   * @name UserCourseControllerCreateUserCourseV2
   * @summary Create user course by course ID
   * @request POST:/{organization}/user-courses/v2
   * @secure
   */
  export namespace UserCourseControllerCreateUserCourseV2 {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateUserCourseDtoV2;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserCourseDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags User Courses
   * @name UserCourseControllerCleanupUserCourses
   * @summary Cleanup user courses
   * @request DELETE:/{organization}/user-courses/cleanup
   * @secure
   */
  export namespace UserCourseControllerCleanupUserCourses {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags User Courses
   * @name UserCourseControllerRemoveUserCourse
   * @summary Delete user course by course ID
   * @request DELETE:/{organization}/user-courses/{courseId}
   * @secure
   */
  export namespace UserCourseControllerRemoveUserCourse {
    export type RequestParams = {
      courseId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags User Payments
   * @name UserPaymentControllerProcessUserPayment
   * @summary Process payment for unpaid courses
   * @request POST:/{organization}/user-payments/process-payment
   * @secure
   */
  export namespace UserPaymentControllerProcessUserPayment {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      successUrl: string;
      cancelUrl: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: UserPaymentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Parent
   * @name ParentControllerFindMyChildren
   * @summary Get all parents children
   * @request GET:/{organization}/users/parent
   * @secure
   */
  export namespace ParentControllerFindMyChildren {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      includePendingRelations?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: MyChildrenDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Parent
   * @name ParentControllerGetStudent
   * @summary Get a student
   * @request GET:/{organization}/users/parent/student/{studentId}
   * @secure
   */
  export namespace ParentControllerGetStudent {
    export type RequestParams = {
      /** Student ID */
      studentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Parent
   * @name ParentControllerUpdateStudent
   * @summary Update a student
   * @request PATCH:/{organization}/users/parent/student/{studentId}
   * @secure
   */
  export namespace ParentControllerUpdateStudent {
    export type RequestParams = {
      /** Student ID */
      studentId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStudentByParentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Parent
   * @name ParentControllerGetPendingUsers
   * @summary Get list of pending student invitations
   * @request GET:/{organization}/users/parent/pending-users
   * @secure
   */
  export namespace ParentControllerGetPendingUsers {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: PendingRelationDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Parent
   * @name ParentControllerCreateStudent
   * @summary Create a student
   * @request POST:/{organization}/users/parent/student
   * @secure
   */
  export namespace ParentControllerCreateStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateStudentByParentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Parent
   * @name ParentControllerResendInvitation
   * @summary Resend invitation to a student
   * @request POST:/{organization}/users/parent/resend-invitation
   * @secure
   */
  export namespace ParentControllerResendInvitation {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = StudentIdDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Attributes
   * @name UserAttributeControllerFindUserAttributes
   * @summary Get list of attributes
   * @request GET:/{organization}/attributes
   * @secure
   */
  export namespace UserAttributeControllerFindUserAttributes {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AttributeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Attributes
   * @name UserAttributeControllerCreateAttribute
   * @summary Create an attribute
   * @request POST:/{organization}/attributes
   * @secure
   */
  export namespace UserAttributeControllerCreateAttribute {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateAttributeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AttributeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Attributes
   * @name UserAttributeControllerFindAttributeById
   * @summary Get an attribute
   * @request GET:/{organization}/attributes/{id}
   * @secure
   */
  export namespace UserAttributeControllerFindAttributeById {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AttributeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Attributes
   * @name UserAttributeControllerUpdateAttribute
   * @summary Update an attribute
   * @request PATCH:/{organization}/attributes/{id}
   * @secure
   */
  export namespace UserAttributeControllerUpdateAttribute {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAttributeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AttributeDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Attributes
   * @name UserAttributeControllerDeleteAttribute
   * @summary Delete an attribute
   * @request DELETE:/{organization}/attributes/{id}
   * @secure
   */
  export namespace UserAttributeControllerDeleteAttribute {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerFindUsers
   * @summary Get list of users
   * @request GET:/{organization}/users/admin
   * @secure
   */
  export namespace AdminUserControllerFindUsers {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /**
       * Whether to include email verified users
       * @default null
       */
      emailVerified?: boolean;
      /**
       * Whether to include phone verified users
       * @default null
       */
      phoneVerified?: boolean;
      /**
       * Whether to include active users
       * @default null
       */
      active?: boolean;
      /** The organization to filter by */
      organizationId?: number;
      /** The first name to filter by */
      firstName?: string;
      /** The last name to filter by */
      lastName?: string;
      /** The email to filter by */
      email?: string;
      /** The phone to filter by */
      phone?: string;
      /** The user type to filter by */
      userTypeId?: number;
      /** The user role type to filter by. Use 0 to filter users without a role. */
      userRoleTypeId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AdminUserDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerCreate
   * @summary Create user
   * @request POST:/{organization}/users/admin
   * @secure
   */
  export namespace AdminUserControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminCreateUserDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerCreateRelationship
   * @summary Create user relationship
   * @request POST:/{organization}/users/admin/{userId}/relationship
   * @secure
   */
  export namespace AdminUserControllerCreateRelationship {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminCreateUserRelationshipDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerFindOne
   * @summary Get user details
   * @request GET:/{organization}/users/admin/{userId}
   * @secure
   */
  export namespace AdminUserControllerFindOne {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerUpdate
   * @summary Update user details
   * @request PATCH:/{organization}/users/admin/{userId}
   * @secure
   */
  export namespace AdminUserControllerUpdate {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminUpdateUserDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdminUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerDeleteUser
   * @summary Delete user
   * @request DELETE:/{organization}/users/admin/{userId}
   * @secure
   */
  export namespace AdminUserControllerDeleteUser {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerSetEnabled
   * @summary Set user enabled or disabled
   * @request POST:/{organization}/users/admin/set-enabled/{userId}
   * @secure
   */
  export namespace AdminUserControllerSetEnabled {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = {
      /** Whether to enable or disable the user */
      enabled?: boolean;
    };
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerResetPassword
   * @summary Reset user password
   * @request POST:/{organization}/users/admin/reset-password/{userId}
   * @secure
   */
  export namespace AdminUserControllerResetPassword {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerSetPasswordExpired
   * @summary Set user password expired
   * @request POST:/{organization}/users/admin/expire-password/{userId}
   * @secure
   */
  export namespace AdminUserControllerSetPasswordExpired {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerSetPassword
   * @summary Set user password
   * @request POST:/{organization}/users/admin/set-password/{userId}
   * @secure
   */
  export namespace AdminUserControllerSetPassword {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminPasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerForceLogout
   * @summary Force logout user
   * @request POST:/{organization}/users/admin/force-logout/{userId}
   * @secure
   */
  export namespace AdminUserControllerForceLogout {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerResetAccessCode
   * @summary Reset user access code
   * @request POST:/{organization}/users/admin/reset-access-code/{userId}
   * @secure
   */
  export namespace AdminUserControllerResetAccessCode {
    export type RequestParams = {
      /** User ID */
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminAccessCodeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerRemoveAccessCode
   * @summary Remove user access code
   * @request POST:/{organization}/users/admin/remove-access-code/{userId}
   * @secure
   */
  export namespace AdminUserControllerRemoveAccessCode {
    export type RequestParams = {
      /** User ID */
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerCreateUserGuardian
   * @summary Create user guardian as administrator
   * @request POST:/{organization}/users/admin/{userId}/guardian
   * @secure
   */
  export namespace AdminUserControllerCreateUserGuardian {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateUserGuardianDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserGuardianDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerUpdateUserGuardian
   * @summary Update user guardian as administrator
   * @request PATCH:/{organization}/users/admin/{userId}/guardian/{guardianId}
   * @secure
   */
  export namespace AdminUserControllerUpdateUserGuardian {
    export type RequestParams = {
      userId: number;
      guardianId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserGuardianDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserGuardianDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerGrantLocalSuperAdmin
   * @summary Grant Local Super Administrator privileges
   * @request POST:/{organization}/users/admin/{userId}/grant-local-super-admin
   * @secure
   */
  export namespace AdminUserControllerGrantLocalSuperAdmin {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerGrantLocalAdmin
   * @summary Grant Local Administrator privileges
   * @request POST:/{organization}/users/admin/{userId}/grant-local-admin
   * @secure
   */
  export namespace AdminUserControllerGrantLocalAdmin {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerCleanStudentStatistics
   * @summary Clean student statistics
   * @request POST:/{organization}/users/admin/{userId}/clean-student-statistics
   * @secure
   */
  export namespace AdminUserControllerCleanStudentStatistics {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerCleanStudentData
   * @summary Clean student data
   * @request POST:/{organization}/users/admin/{userId}/clean-student-data
   * @secure
   */
  export namespace AdminUserControllerCleanStudentData {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Admin users
   * @name AdminUserControllerForceSetVerifiedAttributes
   * @summary Force set verified attributes
   * @request POST:/{organization}/users/admin/{userId}/force-set-verified-attributes
   * @secure
   */
  export namespace AdminUserControllerForceSetVerifiedAttributes {
    export type RequestParams = {
      userId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AdminVerifyAttributeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Bookmark
   * @name BookmarkControllerCreate
   * @summary Create a new bookmark
   * @request POST:/{organization}/profile/bookmarks
   * @secure
   */
  export namespace BookmarkControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateBookmarkDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = BookmarkDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Bookmark
   * @name BookmarkControllerFindAll
   * @summary Get all bookmarks
   * @request GET:/{organization}/profile/bookmarks
   * @secure
   */
  export namespace BookmarkControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      bookmarkFolder?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: BookmarkDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Bookmark
   * @name BookmarkControllerFindOne
   * @summary Get a bookmark by id
   * @request GET:/{organization}/profile/bookmarks/{id}
   * @secure
   */
  export namespace BookmarkControllerFindOne {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = BookmarkDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Bookmark
   * @name BookmarkControllerUpdate
   * @summary Update a bookmark
   * @request PATCH:/{organization}/profile/bookmarks/{id}
   * @secure
   */
  export namespace BookmarkControllerUpdate {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBookmarkDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = BookmarkDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Bookmark
   * @name BookmarkControllerRemove
   * @summary Delete a bookmark
   * @request DELETE:/{organization}/profile/bookmarks/{id}
   * @secure
   */
  export namespace BookmarkControllerRemove {
    export type RequestParams = {
      id: string;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Bookmark
   * @name BookmarkControllerReorderBookmarks
   * @summary Reorder bookmarks
   * @request POST:/{organization}/profile/bookmarks/reorder
   * @secure
   */
  export namespace BookmarkControllerReorderBookmarks {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ReorderBookmarksDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Emails
   * @name EmailControllerSendInviteEmails
   * @summary Send invite emails
   * @request POST:/{organization}/emails/invite
   * @secure
   */
  export namespace EmailControllerSendInviteEmails {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = InviteEmailsDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Emails
   * @name EmailControllerSendEmail
   * @summary Send email
   * @request GET:/{organization}/emails/send/{id}
   * @secure
   */
  export namespace EmailControllerSendEmail {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Payments
   * @name PaymentsControllerFindAll
   * @summary Get all payments
   * @request GET:/{organization}/payments
   * @secure
   */
  export namespace PaymentsControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** @format date-time */
      purchaseDateStart?: string;
      /** @format date-time */
      purchaseDateEnd?: string;
      userId?: number;
      programId?: number;
      courseId?: number;
      classId?: number;
      isPaid?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: AdminUpdatedPaymentDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Payments
   * @name PaymentsControllerCreatePaymentIntent
   * @summary Create Stripe PaymentIntent for Elements
   * @request POST:/{organization}/payments/intent
   * @secure
   */
  export namespace PaymentsControllerCreatePaymentIntent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PaymentProcessIntentDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Payments
   * @name PaymentsControllerCreateSubscriptionCheckout
   * @summary Create Stripe subscription checkout session
   * @request POST:/{organization}/payments/subscriptions/checkout
   * @secure
   */
  export namespace PaymentsControllerCreateSubscriptionCheckout {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = SubscriptionCheckoutDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Deletes a subscription plan. If it has active subscriptions, keeps the Stripe Price active. If no active subscriptions, archives the Stripe Price.
   * @tags Payments
   * @name PaymentsControllerDeleteSubscriptionPlan
   * @summary Delete a subscription plan
   * @request DELETE:/{organization}/payments/subscriptions/plans/{id}
   * @secure
   */
  export namespace PaymentsControllerDeleteSubscriptionPlan {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Cancel a subscription. Can cancel immediately or at the end of the billing period.
   * @tags Payments
   * @name PaymentsControllerCancelSubscription
   * @summary Cancel a subscription
   * @request DELETE:/{organization}/payments/subscriptions/{subscriptionId}
   * @secure
   */
  export namespace PaymentsControllerCancelSubscription {
    export type RequestParams = {
      subscriptionId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = SubscriptionCancelDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Cancel a subscription that is currently in trial period. This will cancel immediately, ending the trial.
   * @tags Payments
   * @name PaymentsControllerCancelTrialSubscription
   * @summary Cancel a trial subscription
   * @request DELETE:/{organization}/payments/subscriptions/trial/{subscriptionId}
   * @secure
   */
  export namespace PaymentsControllerCancelTrialSubscription {
    export type RequestParams = {
      subscriptionId: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Payments
   * @name PaymentsControllerGetMySubscriptions
   * @summary Get current user's subscriptions
   * @request GET:/{organization}/payments/subscriptions/my-subscriptions
   * @secure
   */
  export namespace PaymentsControllerGetMySubscriptions {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Creates a new subscription plan for the organization. If no plans exist, creates a new Stripe Product. If a plan exists, uses the existing Product.
   * @tags Payments
   * @name PaymentsControllerCreateSubscriptionPlan
   * @summary Create a new subscription plan
   * @request POST:/{organization}/payments/subscriptions/plans
   * @secure
   */
  export namespace PaymentsControllerCreateSubscriptionPlan {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateSubscriptionPlanDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Payments
   * @name PaymentsControllerGetSubscriptionPlans
   * @summary Get available subscription plans for organization
   * @request GET:/{organization}/payments/subscriptions/plans
   * @secure
   */
  export namespace PaymentsControllerGetSubscriptionPlans {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Updates the price of a subscription plan. Creates a new Stripe Price and updates all existing subscriptions to use it. The new price takes effect at the next billing cycle for existing subscribers.
   * @tags Payments
   * @name PaymentsControllerUpdateSubscriptionPlanPrice
   * @summary Update subscription plan price
   * @request PATCH:/{organization}/payments/subscriptions/plans/{id}/price
   * @secure
   */
  export namespace PaymentsControllerUpdateSubscriptionPlanPrice {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSubscriptionPlanPriceDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Updates whether a subscription plan is active or inactive. Inactive plans cannot be selected for new subscriptions.
   * @tags Payments
   * @name PaymentsControllerUpdateSubscriptionPlanActive
   * @summary Update subscription plan active status
   * @request PATCH:/{organization}/payments/subscriptions/plans/{id}/active
   * @secure
   */
  export namespace PaymentsControllerUpdateSubscriptionPlanActive {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSubscriptionPlanActiveDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Returns all subscription plans including inactive ones and soft-deleted plans with active subscriptions
   * @tags Payments
   * @name PaymentsControllerGetAdminSubscriptionPlans
   * @summary Get all subscription plans for organization (admin)
   * @request GET:/{organization}/payments/subscriptions/plans/admin
   * @secure
   */
  export namespace PaymentsControllerGetAdminSubscriptionPlans {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * @description Returns all user subscriptions with user information
   * @tags Payments
   * @name PaymentsControllerGetAdminUserSubscriptions
   * @summary Get all user subscriptions for organization (admin)
   * @request GET:/{organization}/payments/subscriptions/users/admin
   * @secure
   */
  export namespace PaymentsControllerGetAdminUserSubscriptions {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Promo Codes
   * @name PromoCodesControllerApplyPromoCode
   * @summary Apply promo code to unpaid user courses
   * @request POST:/{organization}/promo-codes
   * @secure
   */
  export namespace PromoCodesControllerApplyPromoCode {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ApplyPromoCodeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Promo Codes
   * @name PromoCodesControllerDeletePromoCode
   * @summary Remove promo code from unpaid user courses
   * @request DELETE:/{organization}/promo-codes
   * @secure
   */
  export namespace PromoCodesControllerDeletePromoCode {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Promo Codes
   * @name PromoCodesControllerFindAll
   * @summary Get all promo codes
   * @request GET:/{organization}/promo-codes/management/promo-codes
   * @secure
   */
  export namespace PromoCodesControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Filter by specific course IDs. Use empty array [] to include all courses, including promo codes not tied to specific courses. */
      courseId?: number[];
      /** Filter by active/inactive status */
      active?: boolean;
      /** Filter by valid start date from (ISO date string) */
      validStartDateFrom?: string;
      /** Filter by valid start date to (ISO date string) */
      validStartDateTo?: string;
      /** Filter by valid end date from (ISO date string) */
      validEndDateFrom?: string;
      /** Filter by valid end date to (ISO date string) */
      validEndDateTo?: string;
      /** Filter by creation date from (ISO date string) */
      createdAtFrom?: string;
      /** Filter by creation date to (ISO date string) */
      createdAtTo?: string;
      /** Filter by specific promo code */
      promoCode?: string;
      /** Filter by minimum discount value (dollar amount) */
      discountValueFrom?: number;
      /** Filter by maximum discount value (dollar amount) */
      discountValueTo?: number;
      /** Filter by minimum discount percentage */
      discountPercentageFrom?: number;
      /** Filter by maximum discount percentage */
      discountPercentageTo?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: PromoCodeExtendedDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Promo Codes
   * @name PromoCodesControllerFindOne
   * @summary Get a promo code
   * @request GET:/{organization}/promo-codes/management/{id}
   * @secure
   */
  export namespace PromoCodesControllerFindOne {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PromoCodeExtendedDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Promo Codes
   * @name PromoCodesControllerUpdate
   * @summary Update a promo code
   * @request PATCH:/{organization}/promo-codes/management/{id}
   * @secure
   */
  export namespace PromoCodesControllerUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePromoCodeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PromoCodeExtendedDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Promo Codes
   * @name PromoCodesControllerDelete
   * @summary Delete a promo code
   * @request DELETE:/{organization}/promo-codes/management/{id}
   * @secure
   */
  export namespace PromoCodesControllerDelete {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Promo Codes
   * @name PromoCodesControllerCreate
   * @summary Create a promo code
   * @request POST:/{organization}/promo-codes/management
   * @secure
   */
  export namespace PromoCodesControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreatePromoCodeDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PromoCodeExtendedDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Events
   * @name EventsControllerCreate
   * @summary Create a new event
   * @request POST:/{organization}/events
   * @secure
   */
  export namespace EventsControllerCreate {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateEventDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = EventDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Events
   * @name EventsControllerFindAll
   * @summary Get all events
   * @request GET:/{organization}/events
   * @secure
   */
  export namespace EventsControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EventDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Events
   * @name EventsControllerUpdate
   * @summary Update an event
   * @request PATCH:/{organization}/events/{id}
   * @secure
   */
  export namespace EventsControllerUpdate {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateEventDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = EventDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForAdminClasses
   * @summary Get all classes enums
   * @request GET:/{organization}/dynamic/filters/admin/classes
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForAdminClasses {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      isTemplate?: boolean;
      courseId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForAdminCourses
   * @summary Get all courses enums
   * @request GET:/{organization}/dynamic/filters/admin/courses
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForAdminCourses {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      programId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForAdminLessons
   * @summary Get all lessons enums
   * @request GET:/{organization}/dynamic/filters/admin/lessons
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForAdminLessons {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** The ID of the class to filter lessons by */
      classId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForAdminAssignments
   * @summary Get all assignments enums
   * @request GET:/{organization}/dynamic/filters/admin/assignments
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForAdminAssignments {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** The ID of the class to filter assignments by */
      classId?: number;
      /** The ID of the lesson to filter assignments by */
      lessonId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForAdminCoaches
   * @summary Get all coaches enums
   * @request GET:/{organization}/dynamic/filters/admin/coaches
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForAdminCoaches {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Include no coach */
      includeNoCoach?: boolean;
      classId?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForAdminStudents
   * @summary Get all students enums
   * @request GET:/{organization}/dynamic/filters/admin/students
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForAdminStudents {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForAdminKnowledgePointClassifications
   * @summary Get all knowledge point classifications enums
   * @request GET:/{organization}/dynamic/filters/admin/knowledge-point-classifications
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForAdminKnowledgePointClassifications {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForCoachAssignmentClassifications
   * @summary Get all assignment classifications enums
   * @request GET:/{organization}/dynamic/filters/coach/assignment-classifications
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForCoachAssignmentClassifications {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForCoachStudents
   * @summary Get all students enums for coach
   * @request GET:/{organization}/dynamic/filters/coach/students
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForCoachStudents {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForCoachLessons
   * @summary Get all lessons enums for coach
   * @request GET:/{organization}/dynamic/filters/coach/lessons
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForCoachLessons {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Optional include tokens; ignored for this endpoint */
      include?: string;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      assignmentStatus?: a[][];
      assignmentProgress?: a[][];
      assignmentType?: a[][];
      classTopic?: a[][];
      student?: a[][];
      coach?: a[][];
      class?: a[][];
      dueDateWeek?: a[][];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllWeekNumbersForCoach
   * @summary Get all week numbers enums for coach
   * @request GET:/{organization}/dynamic/filters/coach/week-numbers
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllWeekNumbersForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** Optional include tokens; ignored for this endpoint */
      include?: string;
      assignmentFrom?: string;
      assignmentTo?: string;
      dueDateFrom?: string;
      dueDateTo?: string;
      feedbackDateFrom?: string;
      feedbackDateTo?: string;
      assignmentStatus?: a[][];
      assignmentProgress?: a[][];
      assignmentType?: a[][];
      classTopic?: a[][];
      student?: a[][];
      coach?: a[][];
      class?: a[][];
      dueDateWeek?: a[][];
      active?: boolean;
      closed?: boolean;
      sortType?: ASSIGNMENT_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dynamic Filters (enums), Common
   * @name DynamicFiltersControllerFindAllForStudentsLessons
   * @summary Get all lessons enums for students
   * @request GET:/{organization}/dynamic/filters/student/lessons
   * @secure
   */
  export namespace DynamicFiltersControllerFindAllForStudentsLessons {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      active?: boolean;
      closed?: boolean;
      archive?: boolean;
      sortType?: CLASS_TOPIC_SORT_TYPE;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: EnumDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Search
   * @name SearchControllerSearch
   * @summary Search for documents
   * @request GET:/{organization}/search
   * @secure
   */
  export namespace SearchControllerSearch {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      globalSearch?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: SearchResultDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Authorization
   * @name AuthControllerLoginUsernamePassword
   * @request POST:/{organization}/auth/login/username-password
   */
  export namespace AuthControllerLoginUsernamePassword {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UsernamePasswordLoginDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = CognitoCustomAuth;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Authorization
   * @name AuthControllerLoginCode
   * @request POST:/{organization}/auth/login/code
   */
  export namespace AuthControllerLoginCode {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = GlobalTokenLoginDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = CognitoCustomAuth;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name StatisticsControllerGetMatrixForStudent
   * @summary Get matrix for student
   * @request GET:/{organization}/statistics/student/matrix
   * @secure
   */
  export namespace StatisticsControllerGetMatrixForStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      dateFrom: string;
      /** @format date-time */
      dateTo: string;
      /** Array of comma-separated class IDs */
      classIds?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AggregatedMatrixDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name StatisticsControllerGetInsightsForStudent
   * @summary Get statistics insights for student
   * @request GET:/{organization}/statistics/student/insights
   * @secure
   */
  export namespace StatisticsControllerGetInsightsForStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      dateFrom: string;
      /** @format date-time */
      dateTo: string;
      /** Array of comma-separated class IDs */
      classIds?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatisticDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name StatisticsControllerGetRubricsForStudent
   * @summary Get rubrics for student
   * @request GET:/{organization}/statistics/student/rubrics
   * @secure
   */
  export namespace StatisticsControllerGetRubricsForStudent {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      dateFrom: string;
      /** @format date-time */
      dateTo: string;
      /** Array of comma-separated class IDs */
      classIds?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = GroupedStatisticRubricDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name StatisticsControllerGetMatrixForCoach
   * @summary Get matrix for coach's students
   * @request GET:/{organization}/statistics/coach/matrix
   * @secure
   */
  export namespace StatisticsControllerGetMatrixForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      dateFrom: string;
      /** @format date-time */
      dateTo: string;
      /** Array of comma-separated class IDs */
      classIds?: number[];
      /** Array of comma-separated student IDs */
      studentIds?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AggregatedMatrixDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name StatisticsControllerGetInsightsForCoach
   * @summary Get statistics insights for coach's students
   * @request GET:/{organization}/statistics/coach/insights
   * @secure
   */
  export namespace StatisticsControllerGetInsightsForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      dateFrom: string;
      /** @format date-time */
      dateTo: string;
      /** Array of comma-separated class IDs */
      classIds?: number[];
      /** Array of comma-separated student IDs */
      studentIds?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatisticDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Global Endpoints
   * @name StatisticsControllerGetRubricsForCoach
   * @summary Get statistics insights for coach's students
   * @request GET:/{organization}/statistics/coach/rubrics
   * @secure
   */
  export namespace StatisticsControllerGetRubricsForCoach {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      dateFrom: string;
      /** @format date-time */
      dateTo: string;
      /** Array of comma-separated class IDs */
      classIds?: number[];
      /** Array of comma-separated student IDs */
      studentIds?: number[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = GroupedStatisticRubricDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Notifications
   * @name NotificationsControllerFindAll
   * @summary Get notifications for the current user
   * @request GET:/{organization}/notifications
   * @secure
   */
  export namespace NotificationsControllerFindAll {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      acknowledged?: boolean;
      createdFrom?: string;
      createdTo?: string;
      recordTypeId?: a[][];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: any[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Notifications
   * @name NotificationsControllerFindAllEmails
   * @summary Get all email notifications for the current user
   * @request GET:/{organization}/notifications/emails
   * @secure
   */
  export namespace NotificationsControllerFindAllEmails {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      acknowledged?: boolean;
      createdFrom?: string;
      createdTo?: string;
      recordTypeId?: a[][];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: any[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Notifications
   * @name NotificationsControllerDismissNotification
   * @summary Acknowledge a notification
   * @request PATCH:/{organization}/notifications/dismiss/{id}
   * @secure
   */
  export namespace NotificationsControllerDismissNotification {
    export type RequestParams = {
      id: number;
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = boolean;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dashboard
   * @name StudentControllerGetStudentDashboard
   * @summary Get dashboard data for student
   * @request GET:/{organization}/dashboard/student
   * @secure
   */
  export namespace StudentControllerGetStudentDashboard {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StudentDashboardDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dashboard
   * @name StudentControllerGetStudentCalendar
   * @summary Get calendar data for student
   * @request GET:/{organization}/dashboard/student/calendar
   * @secure
   */
  export namespace StudentControllerGetStudentCalendar {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      dueDateFrom: string;
      dueDateTo: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = CalendarDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Dashboard
   * @name AdministratorControllerGetAdministratorDashboard
   * @summary Get dashboard data for letterly administrator
   * @request GET:/{organization}/dashboard/administrator
   * @secure
   */
  export namespace AdministratorControllerGetAdministratorDashboard {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AdministratorDashboardDto;
    export type ResponseError = any;
  }
}

export namespace IStatic {
  /**
   * No description
   * @tags Organizations, RobotsTxt
   * @name RobotsControllerFindOne
   * @summary Get a robots.txt for the specific host
   * @request GET:/static/robots
   */
  export namespace RobotsControllerFindOne {
    export type RequestParams = {};
    export type RequestQuery = {
      host: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = string;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Languages, Common
   * @name LanguageControllerGetSupportedLanguages
   * @summary List of supported languages
   * @request GET:/static/languages
   */
  export namespace LanguageControllerGetSupportedLanguages {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: LanguageDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Publication Types, Common
   * @name PublicationTypeControllerFindAll
   * @summary Get all publication types
   * @request GET:/static/publication-types
   */
  export namespace PublicationTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: PublicationTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @name UserTypeControllerGetSupportedLanguages
   * @summary List of supported user types
   * @request GET:/static/users/types
   */
  export namespace UserTypeControllerGetSupportedLanguages {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      /** Filter roles based on the provided user type privilege */
      userType?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: UserTypeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Viral Loops Static
   * @name ViralLoopsStaticControllerHandleViralLoopsWebhook
   * @request POST:/static/viral-loops/webhooks/viral-loops
   */
  export namespace ViralLoopsStaticControllerHandleViralLoopsWebhook {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Password policies, Common
   * @name PasswordPolicyControllerFindAll
   * @summary Get all password policies
   * @request GET:/static/password-policies
   */
  export namespace PasswordPolicyControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PasswordPolicyDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Payments Static
   * @name PaymentsStaticControllerHandleStripeWebhook
   * @request POST:/static/payments/webhooks/stripe
   */
  export namespace PaymentsStaticControllerHandleStripeWebhook {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Color Bands, Common
   * @name ColorBandControllerFindAll
   * @summary Get all color bands
   * @request GET:/static/color-bands
   */
  export namespace ColorBandControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: ColorBandDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Filters (enums), Common
   * @name FiltersControllerFindAll
   * @request GET:/static/filters
   * @secure
   */
  export namespace FiltersControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Organization slug (if empty, data that base on organization will return empty array)
       * @example "test"
       */
      organization?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = FiltersDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Filters (enums), Common
   * @name FiltersControllerFindAllForCoach
   * @request GET:/static/filters/coach
   * @secure
   */
  export namespace FiltersControllerFindAllForCoach {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Organization slug (if empty, data that base on organization will return empty array)
       * @example "test"
       */
      organization?: string;
      /** Class ID */
      classId?: number;
      /** Class Topic ID */
      classTopicId?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = FiltersDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Filters (enums), Common
   * @name FiltersControllerFindAllForAdmin
   * @request GET:/static/filters/admin
   * @secure
   */
  export namespace FiltersControllerFindAllForAdmin {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Organization slug (if empty, data that base on organization will return empty array)
       * @example "test"
       */
      organization?: string;
      includeInactive: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = FiltersDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Address lists, Common
   * @name CountryControllerFindAll
   * @summary Get all countries
   * @request GET:/static/countries
   */
  export namespace CountryControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: CountryDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Address lists, Common
   * @name StateProvinceControllerFindAll
   * @summary Get all state/provinces for a country
   * @request GET:/static/countries/{countryId}/state-provinces
   */
  export namespace StateProvinceControllerFindAll {
    export type RequestParams = {
      countryId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: StateProvinceDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Address lists, Common
   * @name CityControllerFindAll
   * @summary Get all cities
   * @request GET:/static/countries/{countryId}/state-provinces/{stateProvinceId}/cities
   */
  export namespace CityControllerFindAll {
    export type RequestParams = {
      countryId: number;
      stateProvinceId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: CityDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Address lists, Common
   * @name PostalCodeControllerFindAll
   * @summary Get all cities
   * @request GET:/static/countries/{countryId}/state-provinces/{stateProvinceId}/postal-codes
   */
  export namespace PostalCodeControllerFindAll {
    export type RequestParams = {
      countryId: number;
      stateProvinceId: number;
    };
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: PostalCodeDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Timezones, Common
   * @name TimezoneControllerFindAll
   * @summary Get all timezones
   * @request GET:/static/timezones
   */
  export namespace TimezoneControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      search?: string;
      /** If true, returns only common timezones. If false, returns full list of timezones. */
      defaultTimezones?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: TimeZoneDto[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Debug
   * @name DebugControllerDebug
   * @request GET:/static/debug
   */
  export namespace DebugControllerDebug {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Maintenance
   * @name MaintenanceControllerEmailTest
   * @summary Send a test email
   * @request POST:/static/maintenance/email
   * @secure
   */
  export namespace MaintenanceControllerEmailTest {
    export type RequestParams = {
      /**
       * Organization slug
       * @example "test"
       */
      organization: string;
    };
    export type RequestQuery = {};
    export type RequestBody = {
      /** @example "test@example.com" */
      email?: string;
      /** @example "John Doe" */
      name?: string;
      /** @example "Test Email" */
      subject?: string;
      /** @example "This is a test email" */
      content?: string;
    };
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Sentry
   * @name SentryControllerGetSentry
   * @request GET:/static/sentry
   */
  export namespace SentryControllerGetSentry {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Sentry
   * @name SentryControllerGetBadRequest
   * @request GET:/static/sentry/bad-request
   */
  export namespace SentryControllerGetBadRequest {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Sentry
   * @name SentryControllerGetBadGateway
   * @request GET:/static/sentry/bad-gateway
   */
  export namespace SentryControllerGetBadGateway {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Sentry
   * @name SentryControllerGetInternalServerError
   * @request GET:/static/sentry/internal-server-error
   */
  export namespace SentryControllerGetInternalServerError {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Sentry
   * @name SentryControllerGetNotFound
   * @request GET:/static/sentry/not-found
   */
  export namespace SentryControllerGetNotFound {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Sentry
   * @name SentryControllerGetUnauthorized
   * @request GET:/static/sentry/unauthorized
   */
  export namespace SentryControllerGetUnauthorized {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Sentry
   * @name SentryControllerGetForbidden
   * @request GET:/static/sentry/forbidden
   */
  export namespace SentryControllerGetForbidden {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags AuthEvents (debug)
   * @name AuthEventsControllerFindAll
   * @summary Get all auth events
   * @request GET:/static/auth-events
   * @secure
   */
  export namespace AuthEventsControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * The start date of the range to filter the events
       * @format date-time
       */
      dateFrom?: string;
      /**
       * The end date of the range to filter the events
       * @format date-time
       */
      dateTo?: string;
      /** The organization to filter the events */
      organization?: string;
      /** The user to filter the events */
      user?: string;
      /** The event to filter the events */
      event?: string;
      /** The data to filter the events */
      data?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AuthEvent[];
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags AuthEvents (debug)
   * @name AuthEventsControllerCreate
   * @summary Create an auth event
   * @request POST:/static/auth-events
   */
  export namespace AuthEventsControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAuthEventDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = AuthEvent;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Social Login (For Cognito)
   * @name SocialLoginControllerGetSocialLogin
   * @summary Get a social login by hash
   * @request GET:/static/social-login/{hash}
   */
  export namespace SocialLoginControllerGetSocialLogin {
    export type RequestParams = {
      hash: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SocialLoginDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Social Login (For Cognito)
   * @name SocialLoginControllerCreateSocialLogin
   * @summary Create a new social login
   * @request POST:/static/social-login
   */
  export namespace SocialLoginControllerCreateSocialLogin {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSocialLoginDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SocialLoginDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Social Login (For Cognito)
   * @name SocialLoginControllerUpdateSocialLogin
   * @summary Update a social login
   * @request PATCH:/static/social-login/confirm
   * @secure
   */
  export namespace SocialLoginControllerUpdateSocialLogin {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateSocialLoginDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = SocialLoginDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @name HooksControllerProviderLink
   * @summary Link a provider (SSO account) to a user
   * @request POST:/static/hooks/link/{provider}
   */
  export namespace HooksControllerProviderLink {
    export type RequestParams = {
      /**
       * The provider
       * @example "google"
       */
      provider: string;
    };
    export type RequestQuery = {};
    export type RequestBody = LinkDto;
    export type RequestHeaders = {
      /**
       * The Lambda token
       * @example "iGASFJihSGihadsgfiASFUgiadshg"
       */
      "x-lambda-token": string;
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
}

export namespace IUsers {
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerFindOne
   * @summary Get user profile
   * @request GET:/users/global/profile
   * @secure
   */
  export namespace UserGlobalControllerFindOne {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = GetUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerUpdate
   * @summary Update user profile
   * @request PATCH:/users/global/profile
   * @secure
   */
  export namespace UserGlobalControllerUpdate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = GetUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerFindBasicInfo
   * @summary Get user profile basic info
   * @request GET:/users/global/profile/basic
   * @secure
   */
  export namespace UserGlobalControllerFindBasicInfo {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = BasicUserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerUpdateFirstLogin
   * @summary Update user first login flag
   * @request PATCH:/users/global/profile/first-login
   * @secure
   */
  export namespace UserGlobalControllerUpdateFirstLogin {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerChangePassword
   * @summary Change user password
   * @request POST:/users/global/change-password
   * @secure
   */
  export namespace UserGlobalControllerChangePassword {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ChangePasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UserDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerChangeEmail
   * @summary Change user email
   * @request POST:/users/global/change-email
   * @secure
   */
  export namespace UserGlobalControllerChangeEmail {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ChangeEmailDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerConfirmAccountLostPassword
   * @summary Confirm account lost password
   * @request POST:/users/global/confirm-account-lost-password
   */
  export namespace UserGlobalControllerConfirmAccountLostPassword {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ConfirmAccountLostPasswordDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerConfirmChangeEmail
   * @summary Confirm change of user email
   * @request POST:/users/global/confirm-change-email
   * @secure
   */
  export namespace UserGlobalControllerConfirmChangeEmail {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ConfirmChangeEmailDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerChangePhone
   * @summary Change user phone number
   * @request POST:/users/global/change-phone
   * @secure
   */
  export namespace UserGlobalControllerChangePhone {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ChangePhoneDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerConfirmChangePhone
   * @summary Confirm change of user phone number
   * @request POST:/users/global/confirm-change-phone
   * @secure
   */
  export namespace UserGlobalControllerConfirmChangePhone {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ConfirmChangePhoneDto;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerResetAccessCode
   * @summary Reset user access code
   * @request POST:/users/global/reset-access-code
   * @secure
   */
  export namespace UserGlobalControllerResetAccessCode {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerResendEmailConfirmationCode
   * @summary Resend email confirmation code
   * @request POST:/users/global/resend-email-confirmation-code
   * @secure
   */
  export namespace UserGlobalControllerResendEmailConfirmationCode {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Users Global
   * @name UserGlobalControllerResendPhoneConfirmationCode
   * @summary Resend phone confirmation code
   * @request POST:/users/global/resend-phone-confirmation-code
   * @secure
   */
  export namespace UserGlobalControllerResendPhoneConfirmationCode {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = StatusDto;
    export type ResponseError = any;
  }
}

export namespace INotifications {
  /**
   * No description
   * @tags Notifications
   * @name NotificationsGlobalControllerFindAllGlobalNotifications
   * @summary Get all global notifications
   * @request GET:/notifications/global
   * @secure
   */
  export namespace NotificationsGlobalControllerFindAllGlobalNotifications {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      acknowledged?: boolean;
      createdFrom?: string;
      createdTo?: string;
      recordTypeId?: a[][];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: any[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Notifications
   * @name NotificationsGlobalControllerFindAllEmails
   * @summary Get all global email notifications for the current user
   * @request GET:/notifications/global/emails
   * @secure
   */
  export namespace NotificationsGlobalControllerFindAllEmails {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "ASC" */
      order?: "ASC" | "DESC";
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @default 10
       */
      take?: number;
      acknowledged?: boolean;
      createdFrom?: string;
      createdTo?: string;
      recordTypeId?: a[][];
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = PageDto & {
      data?: any[];
    };
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags Notifications
   * @name NotificationsGlobalControllerDismissNotification
   * @summary Acknowledge a notification
   * @request PATCH:/notifications/global/dismiss/{id}
   * @secure
   */
  export namespace NotificationsGlobalControllerDismissNotification {
    export type RequestParams = {
      id: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = boolean;
    export type ResponseError = any;
  }
}

export namespace IUrl {
  /**
   * No description
   * @tags URL shortener
   * @name UrlControllerFindAttributeById
   * @summary Get an url
   * @request GET:/url/{code}
   */
  export namespace UrlControllerFindAttributeById {
    export type RequestParams = {
      /** The code of the url */
      code: string;
    };
    export type RequestQuery = {
      /** Custom query param to be added to the url as confirmationCode */
      c: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = void;
    export type ResponseError = any;
  }
  /**
   * No description
   * @tags URL shortener
   * @name UrlControllerCreateUrl
   * @summary Create an url
   * @request POST:/url
   */
  export namespace UrlControllerCreateUrl {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateUrlDto;
    export type RequestHeaders = {
      /** The token of the client */
      "x-token": string;
      /**
       * Language code (en, de, etc.)
       * @default "en"
       * @example "en"
       */
      "x-lang"?: any;
      /** Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored. */
      "x-parent-student-id"?: any;
    };
    export type ResponseBody = UrlDto;
    export type ResponseError = any;
  }
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Letterly backend-api
 * @version 1.1.9
 * @contact
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Main
   * @name MainControllerGet
   * @request GET:/
   */
  mainControllerGet = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/`,
      method: "GET",
      ...params,
    });

  /**
   * No description
   *
   * @tags Main
   * @name MainControllerPost
   * @request POST:/
   */
  mainControllerPost = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/`,
      method: "POST",
      ...params,
    });

  /**
   * No description
   *
   * @tags Main
   * @name MainControllerPatch
   * @request PATCH:/
   */
  mainControllerPatch = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/`,
      method: "PATCH",
      ...params,
    });

  /**
   * No description
   *
   * @tags Main
   * @name MainControllerDelete
   * @request DELETE:/
   */
  mainControllerDelete = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/`,
      method: "DELETE",
      ...params,
    });

  singlePurchasePage = {
    /**
     * No description
     *
     * @tags Single Purchase Page
     * @name SinglePurchasePageControllerGetPrograms
     * @request GET:/single-purchase-page/programs
     */
    singlePurchasePageControllerGetPrograms: (
      query?: {
        /** The search query */
        search?: string;
        /**
         * The organization ID
         * @example 1
         */
        organizationId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, SspProgramDto[]>({
        path: `/single-purchase-page/programs`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Single Purchase Page
     * @name SinglePurchasePageControllerGetCourses
     * @request GET:/single-purchase-page/courses
     */
    singlePurchasePageControllerGetCourses: (
      query: {
        /** The search query */
        search?: string;
        /**
         * The program ID
         * @example 1
         */
        programId: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, SspCourseDto[]>({
        path: `/single-purchase-page/courses`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Single Purchase Page
     * @name SinglePurchasePageControllerGetClasses
     * @request GET:/single-purchase-page/classes
     */
    singlePurchasePageControllerGetClasses: (
      query: {
        /** The search query */
        search?: string;
        /**
         * The course ID
         * @example 1
         */
        courseId: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, SspClassDto[]>({
        path: `/single-purchase-page/classes`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Single Purchase Page
     * @name SinglePurchasePageControllerEnroll
     * @summary Enroll student to course [endpoint for parent/guardian]
     * @request POST:/single-purchase-page/enroll
     * @secure
     */
    singlePurchasePageControllerEnroll: (
      data: SppStudentEnrollDto,
      params: RequestParams = {},
    ) =>
      this.request<any, StatusDto>({
        path: `/single-purchase-page/enroll`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Single Purchase Page
     * @name SinglePurchasePageControllerCreateUser
     * @summary Create user
     * @request POST:/single-purchase-page/users
     */
    singlePurchasePageControllerCreateUser: (
      data: SspCreateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<any, SspUserDto>({
        path: `/single-purchase-page/users`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),
  };
  letterlyAdministrator = {
    /**
     * No description
     *
     * @tags Organizations
     * @name OrganizationControllerCreate
     * @summary Create a new organization
     * @request POST:/letterly-administrator/organizations
     * @secure
     */
    organizationControllerCreate: (
      data: CreateOrganizationDto,
      params: RequestParams = {},
    ) =>
      this.request<OrganizationDto, any>({
        path: `/letterly-administrator/organizations`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations
     * @name OrganizationControllerFindAll
     * @summary Get all organizations
     * @request GET:/letterly-administrator/organizations
     * @secure
     */
    organizationControllerFindAll: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        isTemplate?: boolean;
        active?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: OrganizationDto[];
        },
        any
      >({
        path: `/letterly-administrator/organizations`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations
     * @name OrganizationControllerFindOne
     * @summary Get a organization by id or slug
     * @request GET:/letterly-administrator/organizations/{id}
     * @secure
     */
    organizationControllerFindOne: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<OrganizationDto, any>({
        path: `/letterly-administrator/organizations/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations
     * @name OrganizationControllerUpdateAdmin
     * @summary Update a organization by admin / local admin
     * @request PATCH:/letterly-administrator/organizations/{id}
     * @secure
     */
    organizationControllerUpdateAdmin: (
      id: string,
      organization: string,
      data: UpdateOrganizationAdminDto,
      params: RequestParams = {},
    ) =>
      this.request<OrganizationDto, any>({
        path: `/letterly-administrator/organizations/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations
     * @name OrganizationControllerRemove
     * @summary Delete a organization by letterly administrator
     * @request DELETE:/letterly-administrator/organizations/{id}
     * @secure
     */
    organizationControllerRemove: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/letterly-administrator/organizations/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations
     * @name OrganizationControllerUpdateByLetterlyAdmin
     * @summary Update a organization by letterly administrator
     * @request PATCH:/letterly-administrator/organizations/super-admin/{id}
     * @secure
     */
    organizationControllerUpdateByLetterlyAdmin: (
      id: string,
      organization: string,
      data: UpdateOrganizationLetterlyAdminDto,
      params: RequestParams = {},
    ) =>
      this.request<OrganizationDto, any>({
        path: `/letterly-administrator/organizations/super-admin/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations, Common
     * @name OrganizationCategoryControllerFindAll
     * @summary Get all organization categories
     * @request GET:/letterly-administrator/static/organization-categories
     */
    organizationCategoryControllerFindAll: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: OrganizationCategoryDto[];
        },
        any
      >({
        path: `/letterly-administrator/static/organization-categories`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations, Common
     * @name OrganizationRubricNamesControllerFindAll
     * @summary Get all global rubric names available for all organizations
     * @request GET:/letterly-administrator/static/organization-rubric-names
     */
    organizationRubricNamesControllerFindAll: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: RubricNameDto[];
        },
        any
      >({
        path: `/letterly-administrator/static/organization-rubric-names`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations, Configurations
     * @name ConfigurationControllerFindOne
     * @summary Get a configuration for organization
     * @request GET:/letterly-administrator/organizations/{organization}/configurations
     * @secure
     */
    configurationControllerFindOne: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<ConfigurationDto, void>({
        path: `/letterly-administrator/organizations/${organization}/configurations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Organizations, Configurations
     * @name ConfigurationControllerUpdate
     * @summary Update a configuration
     * @request PUT:/letterly-administrator/organizations/{organization}/configurations/{id}
     * @secure
     */
    configurationControllerUpdate: (
      id: number,
      organization: string,
      data: UpdateConfigurationDto,
      params: RequestParams = {},
    ) =>
      this.request<ConfigurationDto, void>({
        path: `/letterly-administrator/organizations/${organization}/configurations/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerFindUsers
     * @summary Get global list of users from all organizations
     * @request GET:/letterly-administrator/users
     * @secure
     */
    letterlyAdministratorUserControllerFindUsers: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /**
         * Whether to include email verified users
         * @default null
         */
        emailVerified?: boolean;
        /**
         * Whether to include phone verified users
         * @default null
         */
        phoneVerified?: boolean;
        /**
         * Whether to include active users
         * @default null
         */
        active?: boolean;
        /** The organization to filter by */
        organizationId?: number;
        /** The first name to filter by */
        firstName?: string;
        /** The last name to filter by */
        lastName?: string;
        /** The email to filter by */
        email?: string;
        /** The phone to filter by */
        phone?: string;
        /** The user type to filter by */
        userTypeId?: number;
        /** The user role type to filter by. Use 0 to filter users without a role. */
        userRoleTypeId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AdminUserDto[];
        },
        any
      >({
        path: `/letterly-administrator/users`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerCreate
     * @summary Create user
     * @request POST:/letterly-administrator/users
     * @secure
     */
    letterlyAdministratorUserControllerCreate: (
      data: AdminCreateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminUserDto, any>({
        path: `/letterly-administrator/users`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerCreateRelationship
     * @summary Create user relationship
     * @request POST:/letterly-administrator/users/{userId}/relationship
     * @secure
     */
    letterlyAdministratorUserControllerCreateRelationship: (
      userId: number,
      data: AdminCreateUserRelationshipDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/${userId}/relationship`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerFindOne
     * @summary Get user details
     * @request GET:/letterly-administrator/users/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerFindOne: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<AdminUserDto, any>({
        path: `/letterly-administrator/users/${userId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerUpdate
     * @summary Update user details
     * @request PATCH:/letterly-administrator/users/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerUpdate: (
      userId: number,
      data: AdminUpdateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminUserDto, any>({
        path: `/letterly-administrator/users/${userId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerSetEnabled
     * @summary Set user enabled or disabled
     * @request POST:/letterly-administrator/users/set-enabled/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerSetEnabled: (
      userId: number,
      data: {
        /** Whether to enable or disable the user */
        enabled?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/set-enabled/${userId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerResetPassword
     * @summary Reset user password
     * @request POST:/letterly-administrator/users/reset-password/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerResetPassword: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/reset-password/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerSetPasswordExpired
     * @summary Set user password expired
     * @request POST:/letterly-administrator/users/expire-password/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerSetPasswordExpired: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/expire-password/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerSetPassword
     * @summary Set user password
     * @request POST:/letterly-administrator/users/set-password/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerSetPassword: (
      userId: number,
      data: AdminPasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/set-password/${userId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerForceLogout
     * @summary Force logout user
     * @request POST:/letterly-administrator/users/force-logout/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerForceLogout: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/force-logout/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerResetAccessCode
     * @summary Reset user access code
     * @request POST:/letterly-administrator/users/reset-access-code/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerResetAccessCode: (
      userId: number,
      data: AdminAccessCodeDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/reset-access-code/${userId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerRemoveAccessCode
     * @summary Remove user access code
     * @request POST:/letterly-administrator/users/remove-access-code/{userId}
     * @secure
     */
    letterlyAdministratorUserControllerRemoveAccessCode: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/remove-access-code/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerCreateUserGuardian
     * @summary Create user guardian as administrator
     * @request POST:/letterly-administrator/users/{userId}/guardian
     * @secure
     */
    letterlyAdministratorUserControllerCreateUserGuardian: (
      userId: number,
      data: CreateUserGuardianDto,
      params: RequestParams = {},
    ) =>
      this.request<UserGuardianDto, any>({
        path: `/letterly-administrator/users/${userId}/guardian`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerUpdateUserGuardian
     * @summary Update user guardian as administrator
     * @request PATCH:/letterly-administrator/users/{userId}/guardian/{guardianId}
     * @secure
     */
    letterlyAdministratorUserControllerUpdateUserGuardian: (
      userId: number,
      guardianId: number,
      data: UpdateUserGuardianDto,
      params: RequestParams = {},
    ) =>
      this.request<UserGuardianDto, any>({
        path: `/letterly-administrator/users/${userId}/guardian/${guardianId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerGrantLetterlyAdmin
     * @summary Grant Letterly administrator privileges
     * @request POST:/letterly-administrator/users/{userId}/grant-letterly-admin
     * @secure
     */
    letterlyAdministratorUserControllerGrantLetterlyAdmin: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/${userId}/grant-letterly-admin`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerGrantLocalSuperAdmin
     * @summary Grant Local Super Administrator privileges
     * @request POST:/letterly-administrator/users/{userId}/grant-local-super-admin
     * @secure
     */
    letterlyAdministratorUserControllerGrantLocalSuperAdmin: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/${userId}/grant-local-super-admin`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerGrantLocalAdmin
     * @summary Grant Local Administrator privileges
     * @request POST:/letterly-administrator/users/{userId}/grant-local-admin
     * @secure
     */
    letterlyAdministratorUserControllerGrantLocalAdmin: (
      userId: number,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/${userId}/grant-local-admin`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name LetterlyAdministratorUserControllerForceSetVerifiedAttributes
     * @summary Force set verified attributes
     * @request POST:/letterly-administrator/users/{userId}/force-set-verified-attributes
     * @secure
     */
    letterlyAdministratorUserControllerForceSetVerifiedAttributes: (
      userId: number,
      data: AdminVerifyAttributeDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/letterly-administrator/users/${userId}/force-set-verified-attributes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dashboard
     * @name LetterlyAdministratorControllerGetLetterlyAdministratorDashboard
     * @summary Get dashboard data for letterly administrator
     * @request GET:/letterly-administrator/dashboard
     * @secure
     */
    letterlyAdministratorControllerGetLetterlyAdministratorDashboard: (
      params: RequestParams = {},
    ) =>
      this.request<AdministratorDashboardDto, any>({
        path: `/letterly-administrator/dashboard`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  organization = {
    /**
     * No description
     *
     * @tags Configurations
     * @name ConfigurationGlobalControllerFindOne
     * @summary Get a global configuration for organization
     * @request GET:/{organization}/configuration
     */
    configurationGlobalControllerFindOne: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<ConfigurationGlobalDto, void>({
        path: `/${organization}/configuration`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Mux
     * @name MuxControllerGetSigningKeys
     * @summary Get Mux signing keys for JWT generation
     * @request GET:/{organization}/mux/signing-keys
     * @secure
     */
    muxControllerGetSigningKeys: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          keyId?: string;
          keySecret?: string;
        },
        any
      >({
        path: `/${organization}/mux/signing-keys`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentsControllerCreateExternalDocument
     * @summary Create an external document (link or video)
     * @request POST:/{organization}/documents/external
     * @secure
     */
    documentsControllerCreateExternalDocument: (
      organization: string,
      data: CreateExternalDocumentDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/documents/external`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentsControllerUploadFile
     * @summary Upload a new document
     * @request POST:/{organization}/documents/internal
     * @secure
     */
    documentsControllerUploadFile: (
      organization: string,
      data: CreateUploadDocumentDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/documents/internal`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentsControllerFindAll
     * @summary Get all documents
     * @request GET:/{organization}/documents
     * @secure
     */
    documentsControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentDto[];
        },
        any
      >({
        path: `/${organization}/documents`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentsControllerGetDocument
     * @request GET:/{organization}/documents/direct/{id}
     * @secure
     */
    documentsControllerGetDocument: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/documents/direct/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentsControllerGetLink
     * @request GET:/{organization}/documents/link/{id}
     * @secure
     */
    documentsControllerGetLink: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/documents/link/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentsControllerUploadFileToAssignment
     * @summary Upload file to assignment
     * @request POST:/{organization}/documents/upload-file-to-assignment
     * @secure
     */
    documentsControllerUploadFileToAssignment: (
      organization: string,
      data: {
        assignmentId?: number;
        /** @format binary */
        file?: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/documents/upload-file-to-assignment`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents, Common
     * @name DocumentTypeControllerFindAll
     * @summary Get all document types
     * @request GET:/{organization}/document-types
     * @secure
     */
    documentTypeControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentTypeDto[];
        },
        any
      >({
        path: `/${organization}/document-types`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentLinkStatusTypeControllerFindAll
     * @summary Get all document link status types
     * @request GET:/{organization}/document-link-status-types
     */
    documentLinkStatusTypeControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentLinkStatusTypeDto[];
        },
        any
      >({
        path: `/${organization}/document-link-status-types`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents, Common
     * @name DocumentAccessPermissionControllerFindAll
     * @summary Get all document access permissions
     * @request GET:/{organization}/document-access-permissions
     */
    documentAccessPermissionControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentAccessPermissionDto[];
        },
        any
      >({
        path: `/${organization}/document-access-permissions`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Document Publish
     * @name DocumentsPublishControllerPublishDocument
     * @summary Publish document to WordPress
     * @request POST:/{organization}/document-publish/{id}
     * @secure
     */
    documentsPublishControllerPublishDocument: (
      id: number,
      organization: string,
      data: DocumentPublishDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/document-publish/${id}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Document Publish
     * @name DocumentsPublishControllerUpdateDocument
     * @summary Update published document on WordPress
     * @request POST:/{organization}/document-publish/{id}/update
     * @secure
     */
    documentsPublishControllerUpdateDocument: (
      id: number,
      organization: string,
      data: DocumentPublishDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/document-publish/${id}/update`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents Likes
     * @name DocumentsLikeControllerGetLikeSummary
     * @summary Get document like summary
     * @request GET:/{organization}/documents-likes/{documentId}
     */
    documentsLikeControllerGetLikeSummary: (
      documentId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/documents-likes/${documentId}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents Likes
     * @name DocumentsLikeControllerLikeDocument
     * @summary Like a document
     * @request POST:/{organization}/documents-likes/{documentId}/like
     */
    documentsLikeControllerLikeDocument: (
      documentId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/documents-likes/${documentId}/like`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerFindAllTypes
     * @summary Get all document tag types
     * @request GET:/{organization}/document-tags/types
     * @secure
     */
    documentTagControllerFindAllTypes: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentTagTypeDto[];
        },
        any
      >({
        path: `/${organization}/document-tags/types`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerCreateType
     * @summary Create a new document tag type
     * @request POST:/{organization}/document-tags/types
     * @secure
     */
    documentTagControllerCreateType: (
      organization: string,
      data: CreateDocumentTagTypeDto,
      params: RequestParams = {},
    ) =>
      this.request<DocumentTagTypeDto, any>({
        path: `/${organization}/document-tags/types`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerUpdateType
     * @summary Update a document tag type
     * @request PATCH:/{organization}/document-tags/types/{id}
     * @secure
     */
    documentTagControllerUpdateType: (
      id: number,
      organization: string,
      data: CreateDocumentTagTypeDto,
      params: RequestParams = {},
    ) =>
      this.request<DocumentTagTypeDto, any>({
        path: `/${organization}/document-tags/types/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerRemoveType
     * @summary Delete a document tag type
     * @request DELETE:/{organization}/document-tags/types/{id}
     * @secure
     */
    documentTagControllerRemoveType: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/document-tags/types/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerFindAllFieldTypes
     * @summary Get all field types
     * @request GET:/{organization}/document-tags/static/field-types
     * @secure
     */
    documentTagControllerFindAllFieldTypes: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentTagFieldTypeDto[];
        },
        any
      >({
        path: `/${organization}/document-tags/static/field-types`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerFindAllAttributeDataTypes
     * @summary Get all attribute data types
     * @request GET:/{organization}/document-tags/static/attribute-data-types
     * @secure
     */
    documentTagControllerFindAllAttributeDataTypes: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentTagAttributeDataTypeDto[];
        },
        any
      >({
        path: `/${organization}/document-tags/static/attribute-data-types`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerFindAllKeywordTypes
     * @summary Get all keyword types
     * @request GET:/{organization}/document-tags/static/keyword-types
     * @secure
     */
    documentTagControllerFindAllKeywordTypes: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentTagKeywordTypeDto[];
        },
        any
      >({
        path: `/${organization}/document-tags/static/keyword-types`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerFindAllTypeScopes
     * @summary Get all document tag type scopes
     * @request GET:/{organization}/document-tags/static/type-scopes
     * @secure
     */
    documentTagControllerFindAllTypeScopes: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: DocumentTagTypeScopeDto[];
        },
        any
      >({
        path: `/${organization}/document-tags/static/type-scopes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents
     * @name DocumentTagControllerFindAllByOwnerId
     * @summary Get all document tags by owner ID and document link type
     * @request GET:/{organization}/document-tags/{id}
     * @secure
     */
    documentTagControllerFindAllByOwnerId: (
      id: string,
      organization: string,
      query: {
        /**
         * Document Link ID Type
         * @example "1"
         */
        documentLinkIdTypeId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/document-tags/${id}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents Multipart
     * @name DocumentMultipartControllerInitiateUpload
     * @summary Initiate a multipart upload
     * @request POST:/{organization}/documents-multipart/initiate
     * @secure
     */
    documentMultipartControllerInitiateUpload: (
      organization: string,
      data: InitiateUploadDto,
      params: RequestParams = {},
    ) =>
      this.request<InitiateUploadResponseDto, any>({
        path: `/${organization}/documents-multipart/initiate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents Multipart
     * @name DocumentMultipartControllerCompleteUpload
     * @summary Complete a multipart upload
     * @request POST:/{organization}/documents-multipart/complete
     * @secure
     */
    documentMultipartControllerCompleteUpload: (
      organization: string,
      data: CompleteUploadDto,
      params: RequestParams = {},
    ) =>
      this.request<CompleteUploadResponseDto, any>({
        path: `/${organization}/documents-multipart/complete`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents Multipart
     * @name DocumentMultipartControllerAbortUpload
     * @summary Abort a multipart upload
     * @request POST:/{organization}/documents-multipart/abort
     * @secure
     */
    documentMultipartControllerAbortUpload: (
      organization: string,
      data: AbortUploadDto,
      params: RequestParams = {},
    ) =>
      this.request<AbortUploadResponseDto, any>({
        path: `/${organization}/documents-multipart/abort`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Documents Multipart
     * @name DocumentMultipartControllerRemoveUpload
     * @summary Remove a multipart upload
     * @request DELETE:/{organization}/documents-multipart/remove/{id}
     * @secure
     */
    documentMultipartControllerRemoveUpload: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/documents-multipart/remove/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerFindFilteredForAdmin
     * @summary Get all assignments for admin
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin
     * @secure
     */
    assignmentControllerFindFilteredForAdmin: (
      organization: string,
      classId: number,
      classTopicId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /**
         * Comma-separated list of includes: status, latestSubmission, latestFeedback, progress, class
         * @example "status,latestSubmission"
         */
        include?: string;
        /** Filter by specific assignment ID */
        assignmentId?: number;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        lastUpdatedDateFrom?: string;
        lastUpdatedDateTo?: string;
        createdAtFrom?: string;
        createdAtTo?: string;
        assignmentType?: number[];
        assignmentOverallStatusType?: number[];
        classTopic?: number[];
        class?: a[][];
        student?: a[][];
        coach?: a[][];
        dueDateWeek?: number[];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/admin`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerCreate
     * @summary Create new assignment
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin
     * @secure
     */
    assignmentControllerCreate: (
      organization: string,
      classId: number,
      classTopicId: number,
      data: CreateAdminAssignmentDto,
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/admin`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerClone
     * @summary Clone assignment
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin/clone
     * @secure
     */
    assignmentControllerClone: (
      organization: string,
      classId: number,
      classTopicId: number,
      data: CloneAssignmentDto,
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/admin/clone`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerAdminUpdate
     * @summary Update assignment
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin/{id}
     * @secure
     */
    assignmentControllerAdminUpdate: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      data: UpdateAdminAssignmentDto,
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/admin/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerDelete
     * @summary Delete assignment
     * @request DELETE:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/admin/{id}
     * @secure
     */
    assignmentControllerDelete: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/admin/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerFindFilteredForStudent
     * @summary Get all assignments for student
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student
     * @secure
     */
    assignmentControllerFindFilteredForStudent: (
      organization: string,
      classId: number,
      classTopicId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Optional include tokens; ignored for this endpoint */
        include?: string;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        assignmentStatus?: a[][];
        assignmentProgress?: a[][];
        assignmentType?: a[][];
        classTopic?: a[][];
        student?: a[][];
        coach?: a[][];
        class?: a[][];
        dueDateWeek?: a[][];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/student`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerFindFilteredForStudentGroupDaily
     * @summary Get all assignments for student grouped daily
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/group-daily
     * @secure
     */
    assignmentControllerFindFilteredForStudentGroupDaily: (
      organization: string,
      classId: number,
      classTopicId: number,
      query: {
        dueDateFrom: string;
        dueDateTo: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentsByDateDto[], any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/student/group-daily`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerFindFilteredForCoach
     * @summary Get all assignments of each student for coach
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/coach
     * @secure
     */
    assignmentControllerFindFilteredForCoach: (
      organization: string,
      classId: number,
      classTopicId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Optional include tokens; ignored for this endpoint */
        include?: string;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        assignmentStatus?: a[][];
        assignmentProgress?: a[][];
        assignmentType?: a[][];
        classTopic?: a[][];
        student?: a[][];
        coach?: a[][];
        class?: a[][];
        dueDateWeek?: a[][];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/coach`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerFindDistinctForCoach
     * @summary Get all distinct assignments for coach
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/coach/distinct
     * @secure
     */
    assignmentControllerFindDistinctForCoach: (
      organization: string,
      classId: number,
      classTopicId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/coach/distinct`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerFindFilteredForCoachGroupDaily
     * @summary Get all assignments for coach grouped daily
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/coach/group-daily
     * @secure
     */
    assignmentControllerFindFilteredForCoachGroupDaily: (
      organization: string,
      classId: number,
      classTopicId: number,
      query: {
        dueDateFrom: string;
        dueDateTo: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentsByDateDto[], any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/coach/group-daily`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerFindOneForStudent
     * @summary Get one assignment for student
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}
     * @secure
     */
    assignmentControllerFindOneForStudent: (
      assignmentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/student/${assignmentId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerUpdate
     * @summary Update an assignment
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}
     * @secure
     */
    assignmentControllerUpdate: (
      assignmentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      data: UpdateAssignmentDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/student/${assignmentId}`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerMarkAsComplete
     * @summary Mark an assignment as complete
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}/mark-as-complete
     * @secure
     */
    assignmentControllerMarkAsComplete: (
      assignmentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/student/${assignmentId}/mark-as-complete`,
        method: "PATCH",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerResetAssignment
     * @summary Reset an assignment
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/student/{assignmentId}/reset
     * @secure
     */
    assignmentControllerResetAssignment: (
      assignmentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/student/${assignmentId}/reset`,
        method: "PATCH",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerUploadFiles
     * @summary Upload files to assignment
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{id}/upload-files
     * @secure
     */
    assignmentControllerUploadFiles: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      data: UploadAssetDocumentsDto,
      params: RequestParams = {},
    ) =>
      this.request<DocumentDto[], any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${id}/upload-files`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Assignments
     * @name AssignmentControllerLinkDocument
     * @summary Link document to assignment
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{id}/link-document
     * @secure
     */
    assignmentControllerLinkDocument: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      data: LinkDocumentDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${id}/link-document`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerFindOne
     * @summary Get a single submission
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}
     * @secure
     */
    submissionControllerFindOne: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerFindAllByAssignment
     * @summary Get all submissions for an assignment
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions
     * @secure
     */
    submissionControllerFindAllByAssignment: (
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto[], any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerFindSubmissionsWithoutFeedback
     * @summary Get all submissions without feedback
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/without-feedback
     * @secure
     */
    submissionControllerFindSubmissionsWithoutFeedback: (
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto[], any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/without-feedback`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerCreate
     * @summary Create a new submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/create
     * @secure
     */
    submissionControllerCreate: (
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/create`,
        method: "POST",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerUpdate
     * @summary Update a submission
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/update
     * @secure
     */
    submissionControllerUpdate: (
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: UpdateSubmissionDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/update`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerSubmit
     * @summary Submit a submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/submit
     * @secure
     */
    submissionControllerSubmit: (
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: SubmitSubmissionDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/submit`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerReprocess
     * @summary Reprocess a submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/reprocess
     * @secure
     */
    submissionControllerReprocess: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/reprocess`,
        method: "POST",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerUploadFile
     * @summary Upload file to submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/upload-file
     * @secure
     */
    submissionControllerUploadFile: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: UploadAssetDocumentDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<DocumentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/upload-file`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerUploadVideo
     * @summary Upload video for a submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video
     * @secure
     */
    submissionControllerUploadVideo: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: UploadVideoDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionVideoDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerGetVideo
     * @summary Get video for a submission
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video
     * @secure
     */
    submissionControllerGetVideo: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionVideoDto, void>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerCommitVideoSubmission
     * @summary Commit video submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/commit
     * @secure
     */
    submissionControllerCommitVideoSubmission: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubmissionDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/commit`,
        method: "POST",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerDeleteVideo
     * @summary Delete video from submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/delete
     * @secure
     */
    submissionControllerDeleteVideo: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/delete`,
        method: "POST",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerGetVideoComments
     * @summary Get all comments for a video submission
     * @request GET:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments
     * @secure
     */
    submissionControllerGetVideoComments: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<VideoCommentDto[], any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerAddVideoComment
     * @summary Add a comment to a video submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments
     * @secure
     */
    submissionControllerAddVideoComment: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: CreateVideoCommentDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<VideoCommentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerUpdateVideoComment
     * @summary Update a video comment
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}
     * @secure
     */
    submissionControllerUpdateVideoComment: (
      commentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      id: string,
      data: UpdateVideoCommentDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<VideoCommentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/${commentId}`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerDeleteVideoComment
     * @summary Delete a video comment
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}/delete
     * @secure
     */
    submissionControllerDeleteVideoComment: (
      commentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      id: string,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/${commentId}/delete`,
        method: "POST",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerAddStudentVideoComment
     * @summary Add a student comment to a video submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/student
     * @secure
     */
    submissionControllerAddStudentVideoComment: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: CreateVideoCommentDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<VideoCommentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/student`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerUpdateStudentVideoComment
     * @summary Update a student comment on a video submission
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}/student
     * @secure
     */
    submissionControllerUpdateStudentVideoComment: (
      id: number,
      commentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: UpdateVideoCommentDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<VideoCommentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/${commentId}/student`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionControllerDeleteStudentVideoComment
     * @summary Delete a student comment from a video submission
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/video/comments/{commentId}/student/delete
     * @secure
     */
    submissionControllerDeleteStudentVideoComment: (
      id: number,
      commentId: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/${commentId}/student/delete`,
        method: "POST",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerGetKnowledgePoints
     * @summary Get all knowledge points of organization grouped by knowledge point classification
     * @request GET:/{organization}/assignments/knowledge-points
     * @secure
     */
    globalAssignmentControllerGetKnowledgePoints: (
      organization: string,
      query?: {
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointGroupedDto[], any>({
        path: `/${organization}/assignments/knowledge-points`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindAllForStudent
     * @summary Get all assignments for student
     * @request GET:/{organization}/assignments/student
     * @secure
     */
    globalAssignmentControllerFindAllForStudent: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Optional include tokens; ignored for this endpoint */
        include?: string;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        assignmentStatus?: a[][];
        assignmentProgress?: a[][];
        assignmentType?: a[][];
        classTopic?: a[][];
        student?: a[][];
        coach?: a[][];
        class?: a[][];
        dueDateWeek?: a[][];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/assignments/student`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindAllForStudentMenu
     * @summary Get assignments for student menu
     * @request GET:/{organization}/assignments/student/menu
     * @secure
     */
    globalAssignmentControllerFindAllForStudentMenu: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<AssignmentInMenuDto[], any>({
        path: `/${organization}/assignments/student/menu`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindByIdForStudent
     * @summary Get assignment details by id
     * @request GET:/{organization}/assignments/student/details/{id}
     * @secure
     */
    globalAssignmentControllerFindByIdForStudent: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDetailsDto, any>({
        path: `/${organization}/assignments/student/details/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindAllForCoach
     * @summary Get all assignments for coach
     * @request GET:/{organization}/assignments/coach
     * @secure
     */
    globalAssignmentControllerFindAllForCoach: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Optional include tokens; ignored for this endpoint */
        include?: string;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        assignmentStatus?: a[][];
        assignmentProgress?: a[][];
        assignmentType?: a[][];
        classTopic?: a[][];
        student?: a[][];
        coach?: a[][];
        class?: a[][];
        dueDateWeek?: a[][];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/assignments/coach`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindAllForAdmin
     * @summary Get all assignments for admin
     * @request GET:/{organization}/assignments/admin
     * @secure
     */
    globalAssignmentControllerFindAllForAdmin: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /**
         * Comma-separated list of includes: status, latestSubmission, latestFeedback, progress, class
         * @example "status,latestSubmission"
         */
        include?: string;
        /** Filter by specific assignment ID */
        assignmentId?: number;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        lastUpdatedDateFrom?: string;
        lastUpdatedDateTo?: string;
        createdAtFrom?: string;
        createdAtTo?: string;
        assignmentType?: number[];
        assignmentOverallStatusType?: number[];
        classTopic?: number[];
        class?: a[][];
        student?: a[][];
        coach?: a[][];
        dueDateWeek?: number[];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/assignments/admin`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindByIdForAdmin
     * @summary Get assignment details by id for admin users
     * @request GET:/{organization}/assignments/{id}
     * @secure
     */
    globalAssignmentControllerFindByIdForAdmin: (
      id: number,
      organization: string,
      query: {
        studentId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentDto, any>({
        path: `/${organization}/assignments/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerGetAssignmentOverviewForAdmin
     * @summary Get assignment overview for admin users
     * @request GET:/{organization}/assignments/admin/{id}/overview
     * @secure
     */
    globalAssignmentControllerGetAssignmentOverviewForAdmin: (
      id: number,
      organization: string,
      query: {
        studentId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AdminAssignmentOverviewDto, any>({
        path: `/${organization}/assignments/admin/${id}/overview`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindAllForAdminCoachView
     * @summary Get all assignments for admin in coach-like view format
     * @request GET:/{organization}/assignments/admin/coach-view
     * @secure
     */
    globalAssignmentControllerFindAllForAdminCoachView: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Optional include tokens; ignored for this endpoint */
        include?: string;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        assignmentStatus?: a[][];
        assignmentProgress?: a[][];
        assignmentType?: a[][];
        classTopic?: a[][];
        student?: a[][];
        coach?: a[][];
        class?: a[][];
        dueDateWeek?: a[][];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/assignments/admin/coach-view`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindAllByStatus
     * @summary Get all assignments for admin by status
     * @request GET:/{organization}/assignments/admin/status
     * @secure
     */
    globalAssignmentControllerFindAllByStatus: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /**
         * Comma-separated list of includes: status, latestSubmission, latestFeedback, progress, class
         * @example "status,latestSubmission"
         */
        include?: string;
        /** Filter by specific assignment ID */
        assignmentId?: number;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        lastUpdatedDateFrom?: string;
        lastUpdatedDateTo?: string;
        createdAtFrom?: string;
        createdAtTo?: string;
        assignmentType?: number[];
        assignmentOverallStatusType?: number[];
        classTopic?: number[];
        class?: a[][];
        student?: a[][];
        coach?: a[][];
        dueDateWeek?: number[];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AssignmentDto[];
        },
        any
      >({
        path: `/${organization}/assignments/admin/status`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Searches for assignments with rich content (highlighting, comments) to help test admin overview modal functionality
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindRichContent
     * @summary Find assignments and submissions with rich content for testing admin modal
     * @request GET:/{organization}/assignments/admin/rich-content
     * @secure
     */
    globalAssignmentControllerFindRichContent: (
      organization: string,
      query?: {
        /**
         * Number of results to return
         * @min 1
         * @max 100
         * @default 20
         */
        limit?: number;
        /** Filter by student ID */
        studentId?: number;
        /** Filter by submission type (DRAFT or FEEDBACK) */
        submissionType?: "DRAFT" | "FEEDBACK";
        /**
         * Only show submissions with highlighting/comment data
         * @default false
         */
        withHighlights?: boolean;
        /**
         * Only show submissions from last 30 days
         * @default false
         */
        recent?: boolean;
        /**
         * Search mode: submissions, students, assignments, complete
         * @default "assignments"
         */
        mode?: "submissions" | "students" | "assignments" | "complete";
      },
      params: RequestParams = {},
    ) =>
      this.request<RichContentResultDto, any>({
        path: `/${organization}/assignments/admin/rich-content`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindFilteredForStudentGroupDaily
     * @summary Get all assignments for student grouped daily
     * @request GET:/{organization}/assignments/student/group-daily
     * @secure
     */
    globalAssignmentControllerFindFilteredForStudentGroupDaily: (
      organization: string,
      query: {
        dueDateFrom: string;
        dueDateTo: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentsByDateDto[], any>({
        path: `/${organization}/assignments/student/group-daily`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalAssignmentControllerFindFilteredForCoachGroupDaily
     * @summary Get all assignments for coach grouped daily
     * @request GET:/{organization}/assignments/coach/group-daily
     * @secure
     */
    globalAssignmentControllerFindFilteredForCoachGroupDaily: (
      organization: string,
      query: {
        dueDateFrom: string;
        dueDateTo: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssignmentsByDateDto[], any>({
        path: `/${organization}/assignments/coach/group-daily`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionFlagControllerSetReadyToBePublishedFlag
     * @summary Set the ready to be published flag for a submission
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/ready-to-be-published
     * @secure
     */
    submissionFlagControllerSetReadyToBePublishedFlag: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: UpdateSubmissionToBePublishedDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/ready-to-be-published`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionFlagControllerSetPlagiarismFlag
     * @summary Set the plagiarism flag for a submission
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/plagiarism
     * @secure
     */
    submissionFlagControllerSetPlagiarismFlag: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: UpdateSubmissionPlagiarismDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/plagiarism`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Submissions
     * @name SubmissionFlagControllerSetPublishingDeniedFlag
     * @summary Set the publishing denied flag for a submission
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{classTopicId}/assignments/{assignmentId}/submissions/{id}/publishing-denied
     * @secure
     */
    submissionFlagControllerSetPublishingDeniedFlag: (
      id: number,
      organization: string,
      classId: number,
      classTopicId: number,
      assignmentId: number,
      data: UpdateSubmissionPublishingDeniedDto,
      query?: {
        /**
         * Student ID
         * @example 1
         */
        studentId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/publishing-denied`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Types
     * @name RubricTypeControllerCreate
     * @summary Create a new rubric type
     * @request POST:/{organization}/rubric-types
     * @secure
     */
    rubricTypeControllerCreate: (
      organization: string,
      data: CreateRubricTypeDto,
      params: RequestParams = {},
    ) =>
      this.request<RubricTypeDto, any>({
        path: `/${organization}/rubric-types`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Types
     * @name RubricTypeControllerFindAll
     * @summary Get all rubric types
     * @request GET:/{organization}/rubric-types
     * @secure
     */
    rubricTypeControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        rubricNameId?: a[][];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: RubricTypeDto[];
        },
        any
      >({
        path: `/${organization}/rubric-types`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Types
     * @name RubricTypeControllerFindOne
     * @summary Get a rubric type by id
     * @request GET:/{organization}/rubric-types/{id}
     * @secure
     */
    rubricTypeControllerFindOne: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<RubricTypeDto, any>({
        path: `/${organization}/rubric-types/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Types
     * @name RubricTypeControllerUpdate
     * @summary Update a rubric type
     * @request PATCH:/{organization}/rubric-types/{id}
     * @secure
     */
    rubricTypeControllerUpdate: (
      id: string,
      organization: string,
      data: UpdateRubricTypeDto,
      params: RequestParams = {},
    ) =>
      this.request<RubricTypeDto, any>({
        path: `/${organization}/rubric-types/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Types
     * @name RubricTypeControllerRemove
     * @summary Delete a rubric type
     * @request DELETE:/{organization}/rubric-types/{id}
     * @secure
     */
    rubricTypeControllerRemove: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/rubric-types/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Names
     * @name RubricNameControllerCreate
     * @summary Create a new rubric name
     * @request POST:/{organization}/rubric-names
     * @secure
     */
    rubricNameControllerCreate: (
      organization: string,
      data: CreateRubricNameDto,
      params: RequestParams = {},
    ) =>
      this.request<RubricNameDto, any>({
        path: `/${organization}/rubric-names`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Names
     * @name RubricNameControllerFindAll
     * @summary Get all rubric names
     * @request GET:/{organization}/rubric-names
     * @secure
     */
    rubricNameControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: RubricNameDto[];
        },
        any
      >({
        path: `/${organization}/rubric-names`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Names
     * @name RubricNameControllerFindOne
     * @summary Get a rubric name by id
     * @request GET:/{organization}/rubric-names/{id}
     * @secure
     */
    rubricNameControllerFindOne: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<RubricNameDto, any>({
        path: `/${organization}/rubric-names/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Names
     * @name RubricNameControllerUpdate
     * @summary Update a rubric name
     * @request PATCH:/{organization}/rubric-names/{id}
     * @secure
     */
    rubricNameControllerUpdate: (
      id: string,
      organization: string,
      data: UpdateRubricNameDto,
      params: RequestParams = {},
    ) =>
      this.request<RubricNameDto, any>({
        path: `/${organization}/rubric-names/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Names
     * @name RubricNameControllerRemove
     * @summary Delete a rubric name
     * @request DELETE:/{organization}/rubric-names/{id}
     * @secure
     */
    rubricNameControllerRemove: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/rubric-names/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Rubric Names
     * @name RubricNameControllerGetRubricNameByObject
     * @summary Get rubric name by object type and ID
     * @request GET:/{organization}/rubric-names/by-object/{objectType}/{objectId}
     * @secure
     */
    rubricNameControllerGetRubricNameByObject: (
      objectType: "assignment" | "class" | "lesson" | "organization",
      objectId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/rubric-names/by-object/${objectType}/${objectId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Points
     * @name KnowledgePointControllerFindAll
     * @summary Get all knowledge points
     * @request GET:/{organization}/knowledge-points
     * @secure
     */
    knowledgePointControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        knowledgePointClassificationId?: a[][];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: KnowledgePointDto[];
        },
        any
      >({
        path: `/${organization}/knowledge-points`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Points
     * @name KnowledgePointControllerCreate
     * @summary Create a knowledge point
     * @request POST:/{organization}/knowledge-points
     * @secure
     */
    knowledgePointControllerCreate: (
      organization: string,
      data: CreateKnowledgePointDto,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointDto, any>({
        path: `/${organization}/knowledge-points`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Points
     * @name KnowledgePointControllerFindOne
     * @summary Get a knowledge point by id
     * @request GET:/{organization}/knowledge-points/{id}
     * @secure
     */
    knowledgePointControllerFindOne: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointDto, any>({
        path: `/${organization}/knowledge-points/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Points
     * @name KnowledgePointControllerUpdate
     * @summary Update a knowledge point by id. If you do not pass any of the optional fields (organizationId, classId, classTopicId, assignmentId), KP owners will be removed.
     * @request PATCH:/{organization}/knowledge-points/{id}
     * @secure
     */
    knowledgePointControllerUpdate: (
      id: number,
      organization: string,
      data: UpdateKnowledgePointDto,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointDto, any>({
        path: `/${organization}/knowledge-points/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Points
     * @name KnowledgePointControllerRemove
     * @summary Delete a knowledge point by id
     * @request DELETE:/{organization}/knowledge-points/{id}
     * @secure
     */
    knowledgePointControllerRemove: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/knowledge-points/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Classifications
     * @name KnowledgePointClassificationControllerFindAll
     * @summary Get all knowledge point classifications
     * @request GET:/{organization}/knowledge-point-classifications
     * @secure
     */
    knowledgePointClassificationControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: KnowledgePointClassificationDto[];
        },
        any
      >({
        path: `/${organization}/knowledge-point-classifications`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Classifications
     * @name KnowledgePointClassificationControllerCreate
     * @summary Create a knowledge point classification
     * @request POST:/{organization}/knowledge-point-classifications
     * @secure
     */
    knowledgePointClassificationControllerCreate: (
      organization: string,
      data: CreateKnowledgePointClassificationDto,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointClassificationDto, any>({
        path: `/${organization}/knowledge-point-classifications`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Classifications
     * @name KnowledgePointClassificationControllerFindOne
     * @summary Get a knowledge point classification by id
     * @request GET:/{organization}/knowledge-point-classifications/{id}
     * @secure
     */
    knowledgePointClassificationControllerFindOne: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointClassificationDto, any>({
        path: `/${organization}/knowledge-point-classifications/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Classifications
     * @name KnowledgePointClassificationControllerUpdate
     * @summary Update a knowledge point classification by id
     * @request PATCH:/{organization}/knowledge-point-classifications/{id}
     * @secure
     */
    knowledgePointClassificationControllerUpdate: (
      id: number,
      organization: string,
      data: UpdateKnowledgePointClassificationDto,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointClassificationDto, any>({
        path: `/${organization}/knowledge-point-classifications/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Classifications
     * @name KnowledgePointClassificationControllerRemove
     * @summary Delete a knowledge point classification by id
     * @request DELETE:/{organization}/knowledge-point-classifications/{id}
     * @secure
     */
    knowledgePointClassificationControllerRemove: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/knowledge-point-classifications/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalSubmissionControllerFindAll
     * @summary Get all submissions for admin, coach or student. The scope is based on the user type.
     * @request GET:/{organization}/submissions
     * @secure
     */
    globalSubmissionControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        lastUpdatedFrom?: string;
        lastUpdatedTo?: string;
        student?: a[][];
        coach?: a[][];
        classTopic?: a[][];
        class?: a[][];
        classWithProgramCourse?: a[][];
        submissionUsageType?: a[][];
        allowedForPublication?: boolean;
        acceptedForPublication?: boolean;
        completed?: boolean;
        approvedForPublication?: boolean;
        published?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: any[];
        },
        any
      >({
        path: `/${organization}/submissions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the current status of assignments for each specified student in a class topic
     *
     * @tags Class Topic Submissions
     * @name ClassTopicSubmissionControllerGetStudentAssignmentStatusMatrix
     * @summary Get assignment status matrix for multiple students
     * @request POST:/{organization}/classes/{classId}/class-topics/{classTopicId}/submissions/status-matrix
     * @secure
     */
    classTopicSubmissionControllerGetStudentAssignmentStatusMatrix: (
      organization: string,
      classId: number,
      classTopicId: number,
      data: StudentAssignmentStatusMatrixRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<StudentAssignmentStatusMatrixResponseDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${classTopicId}/submissions/status-matrix`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Owners
     * @name KnowledgePointOwnerControllerFindAll
     * @summary Get all knowledge point owners
     * @request GET:/{organization}/knowledge-point-owners
     * @secure
     */
    knowledgePointOwnerControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        knowledgePointClassificationId?: a[][];
        organizationId?: a[][];
        classId?: a[][];
        classTopicId?: a[][];
        assignmentId?: a[][];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: KnowledgePointRelationDto[];
        },
        any
      >({
        path: `/${organization}/knowledge-point-owners`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Owners
     * @name KnowledgePointOwnerControllerCreate
     * @summary Create a knowledge point owner
     * @request POST:/{organization}/knowledge-point-owners
     * @secure
     */
    knowledgePointOwnerControllerCreate: (
      organization: string,
      data: CreateKnowledgePointOwnerDto,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointRelationDto, any>({
        path: `/${organization}/knowledge-point-owners`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Owners
     * @name KnowledgePointOwnerControllerFindOne
     * @summary Get a knowledge point owner by id
     * @request GET:/{organization}/knowledge-point-owners/{id}
     * @secure
     */
    knowledgePointOwnerControllerFindOne: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<KnowledgePointRelationDto, any>({
        path: `/${organization}/knowledge-point-owners/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Owners
     * @name KnowledgePointOwnerControllerRemove
     * @summary Delete a knowledge point by id
     * @request DELETE:/{organization}/knowledge-point-owners/{id}
     * @secure
     */
    knowledgePointOwnerControllerRemove: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/knowledge-point-owners/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Knowledge Point Owners
     * @name KnowledgePointOwnerControllerCopy
     * @summary Copy a knowledge point relations from organization, class, lesson or assignment
     * @request POST:/{organization}/knowledge-point-owners/copy
     * @secure
     */
    knowledgePointOwnerControllerCopy: (
      organization: string,
      data: CopyKnowledgePointOwnersDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/knowledge-point-owners/copy`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalClassesControllerFindAllForAdmin
     * @summary Get all classes for admin
     * @request GET:/{organization}/classes/admin
     * @secure
     */
    globalClassesControllerFindAllForAdmin: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archived?: boolean;
        deleted?: boolean;
        sortType?: CLASS_SORT_TYPE;
        courseId?: number[];
        coachId?: number;
        isTemplate?: boolean;
        classId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassDto[];
        },
        any
      >({
        path: `/${organization}/classes/admin`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalClassesControllerGetAssignmentCountsByType
     * @summary Get assignment counts by type for a class
     * @request GET:/{organization}/classes/{classId}/assignment-counts
     * @secure
     */
    globalClassesControllerGetAssignmentCountsByType: (
      classId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/classes/${classId}/assignment-counts`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name GlobalClassTopicControllerFindAllForAdmin
     * @summary Get all class topics (lessons) for admin
     * @request GET:/{organization}/class-topics/admin
     * @secure
     */
    globalClassTopicControllerFindAllForAdmin: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archive?: boolean;
        sortType?: CLASS_TOPIC_SORT_TYPE;
        coachId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassTopicDto[];
        },
        any
      >({
        path: `/${organization}/class-topics/admin`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerCreate
     * @summary Create a new class
     * @request POST:/{organization}/classes
     * @secure
     */
    classControllerCreate: (
      organization: string,
      data: CreateClassDto,
      params: RequestParams = {},
    ) =>
      this.request<ClassDto, any>({
        path: `/${organization}/classes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerFindAll
     * @summary Get all classes
     * @request GET:/{organization}/classes
     * @secure
     */
    classControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archived?: boolean;
        deleted?: boolean;
        sortType?: CLASS_SORT_TYPE;
        courseId?: number[];
        coachId?: number;
        isTemplate?: boolean;
        classId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassDto[];
        },
        any
      >({
        path: `/${organization}/classes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerFindAllForStudent
     * @summary Get all classes for student
     * @request GET:/{organization}/classes/student
     * @secure
     */
    classControllerFindAllForStudent: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archived?: boolean;
        deleted?: boolean;
        sortType?: CLASS_SORT_TYPE;
        courseId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassDto[];
        },
        any
      >({
        path: `/${organization}/classes/student`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerFindAllForStudentMenu
     * @summary Get all classes for student menu
     * @request GET:/{organization}/classes/student/menu
     * @secure
     */
    classControllerFindAllForStudentMenu: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<ClassInMenuDto[], any>({
        path: `/${organization}/classes/student/menu`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerFindAllSubscriptionProgramClasses
     * @summary Get all classes in subscription programs (regardless of enrollment)
     * @request GET:/{organization}/classes/student/subscription
     * @secure
     */
    classControllerFindAllSubscriptionProgramClasses: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassDto[];
        },
        any
      >({
        path: `/${organization}/classes/student/subscription`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerGetSubscriptionStatus
     * @summary Check if user has active subscription in organization
     * @request GET:/{organization}/classes/student/subscription/status
     * @secure
     */
    classControllerGetSubscriptionStatus: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          hasSubscription?: boolean;
        },
        any
      >({
        path: `/${organization}/classes/student/subscription/status`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerFindAvailableForStudent
     * @summary Get all available classes for student (not enrolled)
     * @request GET:/{organization}/classes/student/{id}/available
     * @secure
     */
    classControllerFindAvailableForStudent: (
      id: number,
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ClassDto[], any>({
        path: `/${organization}/classes/student/${id}/available`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerFindAllForCoach
     * @summary Get all classes for coach
     * @request GET:/{organization}/classes/coach
     * @secure
     */
    classControllerFindAllForCoach: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archived?: boolean;
        deleted?: boolean;
        sortType?: CLASS_SORT_TYPE;
        courseId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassDto[];
        },
        any
      >({
        path: `/${organization}/classes/coach`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerFindOne
     * @summary Get a class by id
     * @request GET:/{organization}/classes/{id}
     * @secure
     */
    classControllerFindOne: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<ClassDto, any>({
        path: `/${organization}/classes/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerUpdate
     * @summary Update a class
     * @request PATCH:/{organization}/classes/{id}
     * @secure
     */
    classControllerUpdate: (
      id: number,
      organization: string,
      data: UpdateClassDto,
      params: RequestParams = {},
    ) =>
      this.request<ClassDto, any>({
        path: `/${organization}/classes/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerRemove
     * @summary Delete a class
     * @request DELETE:/{organization}/classes/{id}
     * @secure
     */
    classControllerRemove: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/classes/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerUploadFile
     * @summary Upload file to class
     * @request POST:/{organization}/classes/{id}/upload-file
     * @secure
     */
    classControllerUploadFile: (
      id: number,
      organization: string,
      data: UploadAssetDocumentDto,
      params: RequestParams = {},
    ) =>
      this.request<DocumentDto, any>({
        path: `/${organization}/classes/${id}/upload-file`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerGetStudentsForClass
     * @summary Get students enrolled in a class
     * @request GET:/{organization}/classes/{id}/students
     * @secure
     */
    classControllerGetStudentsForClass: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<SimpleUserDto[], any>({
        path: `/${organization}/classes/${id}/students`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Classes
     * @name ClassControllerLinkDocument
     * @summary Link document to class
     * @request POST:/{organization}/classes/{id}/link-document
     * @secure
     */
    classControllerLinkDocument: (
      id: number,
      organization: string,
      data: LinkDocumentDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/classes/${id}/link-document`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerCreate
     * @summary Create a new class topic
     * @request POST:/{organization}/classes/{classId}/class-topics
     * @secure
     */
    classTopicControllerCreate: (
      organization: string,
      classId: number,
      data: CreateClassTopicDto,
      params: RequestParams = {},
    ) =>
      this.request<ClassTopicDto, any>({
        path: `/${organization}/classes/${classId}/class-topics`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerFindAll
     * @summary Get all class topics
     * @request GET:/{organization}/classes/{classId}/class-topics
     * @secure
     */
    classTopicControllerFindAll: (
      organization: string,
      classId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archive?: boolean;
        sortType?: CLASS_TOPIC_SORT_TYPE;
        coachId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassTopicDto[];
        },
        any
      >({
        path: `/${organization}/classes/${classId}/class-topics`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerFindAllForStudent
     * @summary Get all ClassTopics for student
     * @request GET:/{organization}/classes/{classId}/class-topics/student
     * @secure
     */
    classTopicControllerFindAllForStudent: (
      organization: string,
      classId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archive?: boolean;
        sortType?: CLASS_TOPIC_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassTopicDto[];
        },
        any
      >({
        path: `/${organization}/classes/${classId}/class-topics/student`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerFindAllForCoach
     * @summary Get all ClassTopics for coach
     * @request GET:/{organization}/classes/{classId}/class-topics/coach
     * @secure
     */
    classTopicControllerFindAllForCoach: (
      organization: string,
      classId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archive?: boolean;
        sortType?: CLASS_TOPIC_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ClassTopicDto[];
        },
        any
      >({
        path: `/${organization}/classes/${classId}/class-topics/coach`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerFindOne
     * @summary Get a class topic by id
     * @request GET:/{organization}/classes/{classId}/class-topics/{id}
     * @secure
     */
    classTopicControllerFindOne: (
      id: string,
      organization: string,
      classId: number,
      params: RequestParams = {},
    ) =>
      this.request<ClassTopicDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerUpdate
     * @summary Update a class topic
     * @request PATCH:/{organization}/classes/{classId}/class-topics/{id}
     * @secure
     */
    classTopicControllerUpdate: (
      id: string,
      organization: string,
      classId: number,
      data: UpdateClassTopicDto,
      params: RequestParams = {},
    ) =>
      this.request<ClassTopicDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerRemove
     * @summary Delete a class topic
     * @request DELETE:/{organization}/classes/{classId}/class-topics/{id}
     * @secure
     */
    classTopicControllerRemove: (
      id: string,
      organization: string,
      classId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/classes/${classId}/class-topics/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerUploadFile
     * @summary Upload file to class topic
     * @request POST:/{organization}/classes/{classId}/class-topics/{id}/upload-file
     * @secure
     */
    classTopicControllerUploadFile: (
      id: number,
      organization: string,
      classId: number,
      data: UploadAssetDocumentDto,
      params: RequestParams = {},
    ) =>
      this.request<DocumentDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${id}/upload-file`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Class Topics
     * @name ClassTopicControllerLinkDocument
     * @summary Link document to class topic (lesson)
     * @request POST:/{organization}/classes/{classId}/class-topics/{id}/link-document
     * @secure
     */
    classTopicControllerLinkDocument: (
      id: number,
      organization: string,
      classId: number,
      data: LinkDocumentDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/classes/${classId}/class-topics/${id}/link-document`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Topics
     * @name TopicControllerCreate
     * @summary Create a new topic
     * @request POST:/{organization}/topics
     * @secure
     */
    topicControllerCreate: (
      organization: string,
      data: CreateTopicDto,
      params: RequestParams = {},
    ) =>
      this.request<TopicDto, any>({
        path: `/${organization}/topics`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Topics
     * @name TopicControllerFindAll
     * @summary Get all topics
     * @request GET:/{organization}/topics
     * @secure
     */
    topicControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: TopicDto[];
        },
        any
      >({
        path: `/${organization}/topics`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Topics
     * @name TopicControllerFindOne
     * @summary Get a topic by id
     * @request GET:/{organization}/topics/{id}
     * @secure
     */
    topicControllerFindOne: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<TopicDto, any>({
        path: `/${organization}/topics/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Topics
     * @name TopicControllerUpdate
     * @summary Update a topic
     * @request PATCH:/{organization}/topics/{id}
     * @secure
     */
    topicControllerUpdate: (
      id: string,
      organization: string,
      data: UpdateTopicDto,
      params: RequestParams = {},
    ) =>
      this.request<TopicDto, any>({
        path: `/${organization}/topics/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Topics
     * @name TopicControllerRemove
     * @summary Delete a topic
     * @request DELETE:/{organization}/topics/{id}
     * @secure
     */
    topicControllerRemove: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/topics/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Programs
     * @name ProgramsControllerFindAll
     * @summary Get all programs
     * @request GET:/{organization}/programs
     * @secure
     */
    programsControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ProgramDto[];
        },
        any
      >({
        path: `/${organization}/programs`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Programs
     * @name ProgramsControllerCreate
     * @summary Create a program
     * @request POST:/{organization}/programs
     * @secure
     */
    programsControllerCreate: (
      organization: string,
      data: CreateProgramDto,
      params: RequestParams = {},
    ) =>
      this.request<ProgramDto, any>({
        path: `/${organization}/programs`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Programs
     * @name ProgramsControllerFindOne
     * @summary Get a program
     * @request GET:/{organization}/programs/{id}
     * @secure
     */
    programsControllerFindOne: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<ProgramDto, any>({
        path: `/${organization}/programs/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Programs
     * @name ProgramsControllerUpdate
     * @summary Update a program
     * @request PATCH:/{organization}/programs/{id}
     * @secure
     */
    programsControllerUpdate: (
      id: number,
      organization: string,
      data: UpdateProgramDto,
      params: RequestParams = {},
    ) =>
      this.request<ProgramDto, any>({
        path: `/${organization}/programs/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Programs
     * @name ProgramsControllerDelete
     * @summary Delete a program
     * @request DELETE:/{organization}/programs/{id}
     * @secure
     */
    programsControllerDelete: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/programs/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Courses
     * @name CoursesControllerFindAll
     * @summary Get all courses
     * @request GET:/{organization}/courses
     * @secure
     */
    coursesControllerFindAll: (
      organization: string,
      query: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        programId: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: CourseDto[];
        },
        any
      >({
        path: `/${organization}/courses`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Courses
     * @name CoursesControllerFindAllForAdmin
     * @summary Get all courses for admin
     * @request GET:/{organization}/courses/admin
     * @secure
     */
    coursesControllerFindAllForAdmin: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        programId?: number[];
        languageId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: CourseDto[];
        },
        any
      >({
        path: `/${organization}/courses/admin`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Courses
     * @name CoursesControllerCreateForAdmin
     * @summary Create a course for admin
     * @request POST:/{organization}/courses/admin
     * @secure
     */
    coursesControllerCreateForAdmin: (
      organization: string,
      data: CreateCourseDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/courses/admin`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Courses
     * @name CoursesControllerFindOneForAdmin
     * @summary Get a course for admin
     * @request GET:/{organization}/courses/admin/{id}
     * @secure
     */
    coursesControllerFindOneForAdmin: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/courses/admin/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Courses
     * @name CoursesControllerUpdateForAdmin
     * @summary Update a course for admin
     * @request PATCH:/{organization}/courses/admin/{id}
     * @secure
     */
    coursesControllerUpdateForAdmin: (
      id: number,
      organization: string,
      data: UpdateCourseDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/courses/admin/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Courses
     * @name CoursesControllerDeleteForAdmin
     * @summary Delete a course for admin
     * @request DELETE:/{organization}/courses/admin/{id}
     * @secure
     */
    coursesControllerDeleteForAdmin: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/courses/admin/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin enrollment
     * @name AdminEnrollmentControllerFindAllForStudent
     * @summary Get all enrollments for student
     * @request GET:/{organization}/users/enrollment/student/{id}
     * @secure
     */
    adminEnrollmentControllerFindAllForStudent: (
      id: string,
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: any[];
        },
        any
      >({
        path: `/${organization}/users/enrollment/student/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin enrollment
     * @name AdminEnrollmentControllerEnrollStudentToCourse
     * @summary Enroll a student to a course
     * @request POST:/{organization}/users/enrollment/course
     * @secure
     */
    adminEnrollmentControllerEnrollStudentToCourse: (
      organization: string,
      data: EnrollToCourseDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/enrollment/course`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin enrollment
     * @name AdminEnrollmentControllerEnrollStudentToClass
     * @summary Enroll a student to a class
     * @request POST:/{organization}/users/enrollment/class
     * @secure
     */
    adminEnrollmentControllerEnrollStudentToClass: (
      organization: string,
      data: EnrollToClassDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/enrollment/class`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin enrollment
     * @name AdminEnrollmentControllerEnrollStudentToLesson
     * @summary Enroll a student to a lesson
     * @request POST:/{organization}/users/enrollment/lesson
     * @secure
     */
    adminEnrollmentControllerEnrollStudentToLesson: (
      organization: string,
      data: EnrollToClassTopicDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/enrollment/lesson`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin enrollment
     * @name AdminEnrollmentControllerEnrollStudentToAssignment
     * @summary Enroll a student to an assignment
     * @request POST:/{organization}/users/enrollment/assignment
     * @secure
     */
    adminEnrollmentControllerEnrollStudentToAssignment: (
      organization: string,
      data: EnrollToAssignmentDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/enrollment/assignment`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin enrollment
     * @name AdminEnrollmentControllerRemoveStudentFromClass
     * @summary Suspend a student from a class
     * @request PATCH:/{organization}/users/enrollment/class/suspend
     * @secure
     */
    adminEnrollmentControllerRemoveStudentFromClass: (
      organization: string,
      data: EnrollToClassDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/enrollment/class/suspend`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin enrollment
     * @name AdminEnrollmentControllerRemoveStudentFromCourse
     * @summary Suspend a student from a course
     * @request PATCH:/{organization}/users/enrollment/course/suspend
     * @secure
     */
    adminEnrollmentControllerRemoveStudentFromCourse: (
      organization: string,
      data: EnrollToCourseDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/enrollment/course/suspend`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerFindOne
     * @request GET:/{organization}/users/profile
     * @secure
     */
    userControllerFindOne: (organization: string, params: RequestParams = {}) =>
      this.request<GetUserDto, any>({
        path: `/${organization}/users/profile`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerUpdate
     * @summary Update user profile
     * @request PATCH:/{organization}/users/profile
     * @secure
     */
    userControllerUpdate: (
      organization: string,
      data: UpdateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<GetUserDto, any>({
        path: `/${organization}/users/profile`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerLinkGoogleAccount
     * @summary Link Google account
     * @request POST:/{organization}/users/link-google
     * @secure
     */
    userControllerLinkGoogleAccount: (
      organization: string,
      data: {
        googleToken?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/link-google`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerUnlinkGoogleAccount
     * @summary Unlink Google account
     * @request POST:/{organization}/users/unlink-google
     * @secure
     */
    userControllerUnlinkGoogleAccount: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/unlink-google`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerFindCoach
     * @summary Get user assigned coach
     * @request GET:/{organization}/users/profile/coach
     * @secure
     */
    userControllerFindCoach: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<GetCoachDto, any>({
        path: `/${organization}/users/profile/coach`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerFindAllEffectiveCoaches
     * @summary Get all effective coaches for the user with pagination
     * @request GET:/{organization}/users/profile/coaches
     * @secure
     */
    userControllerFindAllEffectiveCoaches: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        userAssignedCoachFirst?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageDto, any>({
        path: `/${organization}/users/profile/coaches`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerUpdateFirstLogin
     * @summary Update user first login flag
     * @request PATCH:/{organization}/users/profile/first-login
     * @secure
     */
    userControllerUpdateFirstLogin: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/profile/first-login`,
        method: "PATCH",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerChangePassword
     * @summary Change user password
     * @request POST:/{organization}/users/change-password
     * @secure
     */
    userControllerChangePassword: (
      organization: string,
      data: ChangePasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/users/change-password`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerResetPassword
     * @summary Reset user password
     * @request POST:/{organization}/users/reset-password
     */
    userControllerResetPassword: (
      organization: string,
      data: ResetPasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/reset-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerConfirmResetPassword
     * @summary Confirm reset user password
     * @request POST:/{organization}/users/confirm-reset-password
     */
    userControllerConfirmResetPassword: (
      organization: string,
      data: ConfirmResetPasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/confirm-reset-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerAcceptRelation
     * @request GET:/{organization}/users/profile/accept-relation/{hash}
     * @secure
     */
    userControllerAcceptRelation: (
      hash: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/profile/accept-relation/${hash}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerConfirmUserRelation
     * @request GET:/{organization}/users/confirm-user-relation/{hash}
     */
    userControllerConfirmUserRelation: (
      hash: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/confirm-user-relation/${hash}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerChangeEmail
     * @summary Change user email
     * @request POST:/{organization}/users/change-email
     * @secure
     */
    userControllerChangeEmail: (
      organization: string,
      data: ChangeEmailDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/change-email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerConfirmChangeEmail
     * @summary Confirm change of user email
     * @request POST:/{organization}/users/confirm-change-email
     * @secure
     */
    userControllerConfirmChangeEmail: (
      organization: string,
      data: ConfirmChangeEmailDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/confirm-change-email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerConfirmAccountLostPassword
     * @summary Confirm account lost password
     * @request POST:/{organization}/users/confirm-account-lost-password
     */
    userControllerConfirmAccountLostPassword: (
      organization: string,
      data: ConfirmAccountLostPasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/confirm-account-lost-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerChangePhone
     * @summary Change user phone number
     * @request POST:/{organization}/users/change-phone
     * @secure
     */
    userControllerChangePhone: (
      organization: string,
      data: ChangePhoneDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/change-phone`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerConfirmChangePhone
     * @summary Confirm change of user phone number
     * @request POST:/{organization}/users/confirm-change-phone
     * @secure
     */
    userControllerConfirmChangePhone: (
      organization: string,
      data: ConfirmChangePhoneDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/confirm-change-phone`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerResetAccessCode
     * @summary Reset user access code
     * @request POST:/{organization}/users/reset-access-code
     * @secure
     */
    userControllerResetAccessCode: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/reset-access-code`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerResendEmailConfirmationCode
     * @summary Resend email confirmation code
     * @request POST:/{organization}/users/resend-email-confirmation-code
     * @secure
     */
    userControllerResendEmailConfirmationCode: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/resend-email-confirmation-code`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerResendPhoneConfirmationCode
     * @summary Resend phone confirmation code
     * @request POST:/{organization}/users/resend-phone-confirmation-code
     * @secure
     */
    userControllerResendPhoneConfirmationCode: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/resend-phone-confirmation-code`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerSetUserAvatar
     * @summary Set user avatar
     * @request POST:/{organization}/users/upload-avatar
     * @secure
     */
    userControllerSetUserAvatar: (
      organization: string,
      data: {
        /** @format binary */
        file?: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/upload-avatar`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerGetBilling
     * @summary Get user billing
     * @request GET:/{organization}/users/billing
     * @secure
     */
    userControllerGetBilling: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        paid?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserPaymentDto, any>({
        path: `/${organization}/users/billing`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerGetUserBilling
     * @summary Get user billing
     * @request GET:/{organization}/users/user-billing
     * @secure
     */
    userControllerGetUserBilling: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserBillingDto, any>({
        path: `/${organization}/users/user-billing`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerGetUserGuardians
     * @summary Get user guardians
     * @request GET:/{organization}/users/guardian
     * @secure
     */
    userControllerGetUserGuardians: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<UserGuardianDto[], any>({
        path: `/${organization}/users/guardian`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerCreateUserGuardian
     * @summary Create user guardian
     * @request POST:/{organization}/users/guardian
     * @secure
     */
    userControllerCreateUserGuardian: (
      organization: string,
      data: CreateUserGuardianDto,
      params: RequestParams = {},
    ) =>
      this.request<UserGuardianDto, any>({
        path: `/${organization}/users/guardian`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerUpdateUserGuardian
     * @summary Update user guardian
     * @request PATCH:/{organization}/users/guardian/{id}
     * @secure
     */
    userControllerUpdateUserGuardian: (
      id: number,
      organization: string,
      data: UpdateUserGuardianDto,
      params: RequestParams = {},
    ) =>
      this.request<UserGuardianDto, any>({
        path: `/${organization}/users/guardian/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerDeleteUserGuardian
     * @summary Delete user guardian
     * @request DELETE:/{organization}/users/guardian/{id}
     * @secure
     */
    userControllerDeleteUserGuardian: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/guardian/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags My students
     * @name MyStudentControllerFindMyStudents
     * @summary Get all my students
     * @request GET:/{organization}/coach/my-students
     * @secure
     */
    myStudentControllerFindMyStudents: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: MyStudentsDto[];
        },
        any
      >({
        path: `/${organization}/coach/my-students`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerListQuestions
     * @summary List questions
     * @request GET:/{organization}/onboarding/questions
     */
    onboardingControllerListQuestions: (
      organization: string,
      query: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        userType: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: UserQuestionDto[];
        },
        any
      >({
        path: `/${organization}/onboarding/questions`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerCreateStudent
     * @summary Create student
     * @request POST:/{organization}/onboarding/student
     */
    onboardingControllerCreateStudent: (
      organization: string,
      data: PostRegisterStudentDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/onboarding/student`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerCreateParent
     * @summary Create parent
     * @request POST:/{organization}/onboarding/parent
     */
    onboardingControllerCreateParent: (
      organization: string,
      data: PostRegisterParentDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/onboarding/parent`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerCreateCoach
     * @summary Create coach
     * @request POST:/{organization}/onboarding/coach
     */
    onboardingControllerCreateCoach: (
      organization: string,
      data: PostRegisterCoachDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/onboarding/coach`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerCreateAdministrator
     * @summary Create administrator
     * @request POST:/{organization}/onboarding/administrator
     */
    onboardingControllerCreateAdministrator: (
      organization: string,
      data: PostRegisterLocalAdministratorDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/onboarding/administrator`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerResendConfirmationCodeEmail
     * @summary Resend confirmation code for email
     * @request POST:/{organization}/onboarding/resend-confirmation-code-email
     */
    onboardingControllerResendConfirmationCodeEmail: (
      organization: string,
      data: ResendConfirmationCodeDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/onboarding/resend-confirmation-code-email`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerResendConfirmationCodePhone
     * @summary Resend confirmation code for phone
     * @request POST:/{organization}/onboarding/resend-confirmation-code-phone
     */
    onboardingControllerResendConfirmationCodePhone: (
      organization: string,
      data: ResendConfirmationCodeDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/onboarding/resend-confirmation-code-phone`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Onboarding
     * @name OnboardingControllerGetDetailsByIdentityCode
     * @summary Get details by identity code
     * @request GET:/{organization}/onboarding/details-by-identity-code
     */
    onboardingControllerGetDetailsByIdentityCode: (
      identityCode: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<UserDetailsByRegistrationCodeDto, any>({
        path: `/${organization}/onboarding/details-by-identity-code`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin coach
     * @name AdminCoachControllerFindCoaches
     * @summary Get all coaches
     * @request GET:/{organization}/users/coach
     * @secure
     */
    adminCoachControllerFindCoaches: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        classIds?: number[];
        classId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/coach`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin coach
     * @name AdminCoachControllerCreateCoach
     * @summary Create a coach
     * @request POST:/{organization}/users/coach
     * @secure
     */
    adminCoachControllerCreateCoach: (
      organization: string,
      data: CreateCoachDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminCoachDto, any>({
        path: `/${organization}/users/coach`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin coach
     * @name AdminCoachControllerFindOne
     * @summary Get a coach
     * @request GET:/{organization}/users/coach/{id}
     * @secure
     */
    adminCoachControllerFindOne: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<AdminCoachDto, any>({
        path: `/${organization}/users/coach/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin coach
     * @name AdminCoachControllerUpdateCoach
     * @summary Update a coach
     * @request PATCH:/{organization}/users/coach/{id}
     * @secure
     */
    adminCoachControllerUpdateCoach: (
      id: number,
      organization: string,
      data: UpdateCoachDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminCoachDto, any>({
        path: `/${organization}/users/coach/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin coach
     * @name AdminCoachControllerDeleteCoach
     * @summary Delete a coach
     * @request DELETE:/{organization}/users/coach/{id}
     * @secure
     */
    adminCoachControllerDeleteCoach: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/coach/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin coach
     * @name AdminCoachControllerFindCoachStudents
     * @summary Get list of students assigned to a coach
     * @request GET:/{organization}/users/coach/{id}/students
     * @secure
     */
    adminCoachControllerFindCoachStudents: (
      id: number,
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AdminCoachStudentDto[];
        },
        any
      >({
        path: `/${organization}/users/coach/${id}/students`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student notes
     * @name AdminStudentNotesControllerFindStudents
     * @summary Get list of students notes
     * @request GET:/{organization}/users/student/notes
     * @secure
     */
    adminStudentNotesControllerFindStudents: (
      organization: string,
      query: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        studentId: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: StudentNotesFetchDto[];
        },
        any
      >({
        path: `/${organization}/users/student/notes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student notes
     * @name AdminStudentNotesControllerCreate
     * @summary Create a new student note
     * @request POST:/{organization}/users/student/notes
     * @secure
     */
    adminStudentNotesControllerCreate: (
      organization: string,
      data: CreateUserNoteDto,
      params: RequestParams = {},
    ) =>
      this.request<UserNoteDto, any>({
        path: `/${organization}/users/student/notes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student notes
     * @name AdminStudentNotesControllerUpdate
     * @summary Update a student note
     * @request PATCH:/{organization}/users/student/notes/{id}
     * @secure
     */
    adminStudentNotesControllerUpdate: (
      id: number,
      organization: string,
      data: UpdateUserNoteDto,
      params: RequestParams = {},
    ) =>
      this.request<UserNoteDto, any>({
        path: `/${organization}/users/student/notes/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student notes
     * @name AdminStudentNotesControllerDelete
     * @summary Delete a student note
     * @request DELETE:/{organization}/users/student/notes/{id}
     * @secure
     */
    adminStudentNotesControllerDelete: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/student/notes/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin user attributes
     * @name AdminUserAttributeControllerFindAll
     * @summary Get list of user attributes
     * @request GET:/{organization}/users/attributes
     * @secure
     */
    adminUserAttributeControllerFindAll: (
      organization: string,
      query: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 500
         * @default 10
         */
        take?: number;
        search?: string;
        userId: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: UserAttributeDto[];
        },
        any
      >({
        path: `/${organization}/users/attributes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin user attributes
     * @name AdminUserAttributeControllerCreate
     * @summary Create a user attribute
     * @request POST:/{organization}/users/attributes
     * @secure
     */
    adminUserAttributeControllerCreate: (
      organization: string,
      data: CreateUserAttributeDto,
      params: RequestParams = {},
    ) =>
      this.request<UserAttributeDto, any>({
        path: `/${organization}/users/attributes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin user attributes
     * @name AdminUserAttributeControllerUpdate
     * @summary Update a user attribute
     * @request PATCH:/{organization}/users/attributes
     * @secure
     */
    adminUserAttributeControllerUpdate: (
      organization: string,
      data: UpdateUserAttributeDto,
      params: RequestParams = {},
    ) =>
      this.request<UserAttributeDto, any>({
        path: `/${organization}/users/attributes`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin user attributes
     * @name AdminUserAttributeControllerDeleteUserAttribute
     * @summary Delete a user attribute
     * @request DELETE:/{organization}/users/attributes
     * @secure
     */
    adminUserAttributeControllerDeleteUserAttribute: (
      organization: string,
      data: DeleteUserAttributeDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/attributes`,
        method: "DELETE",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin user attributes
     * @name AdminUserAttributeControllerFindOne
     * @summary Get a user attribute
     * @request GET:/{organization}/users/attributes/{attributeId}
     * @secure
     */
    adminUserAttributeControllerFindOne: (
      attributeId: number,
      organization: string,
      query: {
        /** User ID */
        userId: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserAttributeDto, any>({
        path: `/${organization}/users/attributes/${attributeId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerFindStudents
     * @summary Get list of students
     * @request GET:/{organization}/users/student
     * @secure
     */
    adminStudentControllerFindStudents: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        classIds?: number[];
        coachIds?: number[];
        assignmentIds?: number[];
        assignmentStatusIds?: number[];
        userLinkStatus?: number[];
        tutoringClassAssigned?: boolean;
        householdId?: number;
        coachAssigned?: boolean;
        programId?: number;
        courseId?: number;
        classId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AdminStudentDto[];
        },
        any
      >({
        path: `/${organization}/users/student`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerCreateStudent
     * @summary Create a student
     * @request POST:/{organization}/users/student
     * @secure
     */
    adminStudentControllerCreateStudent: (
      organization: string,
      data: CreateStudentDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminStudentDto, any>({
        path: `/${organization}/users/student`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerFindSiblings
     * @summary Get list of student siblings
     * @request GET:/{organization}/users/student/{id}/siblings
     * @secure
     */
    adminStudentControllerFindSiblings: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AdminStudentDto[];
        },
        any
      >({
        path: `/${organization}/users/student/${id}/siblings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerFindOne
     * @summary Get a student
     * @request GET:/{organization}/users/student/{id}
     * @secure
     */
    adminStudentControllerFindOne: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/users/student/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerUpdateStudent
     * @summary Update a student
     * @request PATCH:/{organization}/users/student/{id}
     * @secure
     */
    adminStudentControllerUpdateStudent: (
      id: number,
      organization: string,
      data: UpdateStudentDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminStudentDto, any>({
        path: `/${organization}/users/student/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerDeleteStudent
     * @summary Delete a student
     * @request DELETE:/{organization}/users/student/{id}
     * @secure
     */
    adminStudentControllerDeleteStudent: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/student/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerAssignCoach
     * @summary Assign a coach to a student
     * @request POST:/{organization}/users/student/assign-coach
     * @secure
     */
    adminStudentControllerAssignCoach: (
      organization: string,
      data: AssignCoachDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/student/assign-coach`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin student
     * @name AdminStudentControllerAssignStudentClassCoach
     * @summary Assign a student class coach
     * @request POST:/{organization}/users/student/assign-class-coach
     * @secure
     */
    adminStudentControllerAssignStudentClassCoach: (
      organization: string,
      data: AssignStudentClassCoachDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/student/assign-class-coach`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User Courses
     * @name UserCourseControllerListUserCourses
     * @summary List user courses
     * @request GET:/{organization}/user-courses
     * @secure
     */
    userCourseControllerListUserCourses: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        paid?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: UserCourseDto[];
        },
        any
      >({
        path: `/${organization}/user-courses`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User Courses
     * @name UserCourseControllerCreateUserCourse
     * @summary Create user course by course ID
     * @request POST:/{organization}/user-courses
     * @secure
     */
    userCourseControllerCreateUserCourse: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<UserCourseDto, any>({
        path: `/${organization}/user-courses`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User Courses
     * @name UserCourseControllerListAvailableCourses
     * @summary List courses available for enrollment for a specific student
     * @request GET:/{organization}/user-courses/{studentId}/available
     * @secure
     */
    userCourseControllerListAvailableCourses: (
      studentId: number,
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: CourseDto[];
        },
        any
      >({
        path: `/${organization}/user-courses/${studentId}/available`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User Courses
     * @name UserCourseControllerCreateUserCourseV2
     * @summary Create user course by course ID
     * @request POST:/{organization}/user-courses/v2
     * @secure
     */
    userCourseControllerCreateUserCourseV2: (
      organization: string,
      data: CreateUserCourseDtoV2,
      params: RequestParams = {},
    ) =>
      this.request<UserCourseDto, any>({
        path: `/${organization}/user-courses/v2`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User Courses
     * @name UserCourseControllerCleanupUserCourses
     * @summary Cleanup user courses
     * @request DELETE:/{organization}/user-courses/cleanup
     * @secure
     */
    userCourseControllerCleanupUserCourses: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/user-courses/cleanup`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags User Courses
     * @name UserCourseControllerRemoveUserCourse
     * @summary Delete user course by course ID
     * @request DELETE:/{organization}/user-courses/{courseId}
     * @secure
     */
    userCourseControllerRemoveUserCourse: (
      courseId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/user-courses/${courseId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags User Payments
     * @name UserPaymentControllerProcessUserPayment
     * @summary Process payment for unpaid courses
     * @request POST:/{organization}/user-payments/process-payment
     * @secure
     */
    userPaymentControllerProcessUserPayment: (
      organization: string,
      query: {
        successUrl: string;
        cancelUrl: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: UserPaymentDto[];
        },
        any
      >({
        path: `/${organization}/user-payments/process-payment`,
        method: "POST",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Parent
     * @name ParentControllerFindMyChildren
     * @summary Get all parents children
     * @request GET:/{organization}/users/parent
     * @secure
     */
    parentControllerFindMyChildren: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        includePendingRelations?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: MyChildrenDto[];
        },
        any
      >({
        path: `/${organization}/users/parent`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Parent
     * @name ParentControllerGetStudent
     * @summary Get a student
     * @request GET:/{organization}/users/parent/student/{studentId}
     * @secure
     */
    parentControllerGetStudent: (
      studentId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/users/parent/student/${studentId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Parent
     * @name ParentControllerUpdateStudent
     * @summary Update a student
     * @request PATCH:/{organization}/users/parent/student/{studentId}
     * @secure
     */
    parentControllerUpdateStudent: (
      studentId: number,
      organization: string,
      data: UpdateStudentByParentDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/users/parent/student/${studentId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Parent
     * @name ParentControllerGetPendingUsers
     * @summary Get list of pending student invitations
     * @request GET:/{organization}/users/parent/pending-users
     * @secure
     */
    parentControllerGetPendingUsers: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: PendingRelationDto[];
        },
        any
      >({
        path: `/${organization}/users/parent/pending-users`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Parent
     * @name ParentControllerCreateStudent
     * @summary Create a student
     * @request POST:/{organization}/users/parent/student
     * @secure
     */
    parentControllerCreateStudent: (
      organization: string,
      data: CreateStudentByParentDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/${organization}/users/parent/student`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Parent
     * @name ParentControllerResendInvitation
     * @summary Resend invitation to a student
     * @request POST:/{organization}/users/parent/resend-invitation
     * @secure
     */
    parentControllerResendInvitation: (
      organization: string,
      data: StudentIdDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/parent/resend-invitation`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Attributes
     * @name UserAttributeControllerFindUserAttributes
     * @summary Get list of attributes
     * @request GET:/{organization}/attributes
     * @secure
     */
    userAttributeControllerFindUserAttributes: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AttributeDto[];
        },
        any
      >({
        path: `/${organization}/attributes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Attributes
     * @name UserAttributeControllerCreateAttribute
     * @summary Create an attribute
     * @request POST:/{organization}/attributes
     * @secure
     */
    userAttributeControllerCreateAttribute: (
      organization: string,
      data: CreateAttributeDto,
      params: RequestParams = {},
    ) =>
      this.request<AttributeDto, any>({
        path: `/${organization}/attributes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Attributes
     * @name UserAttributeControllerFindAttributeById
     * @summary Get an attribute
     * @request GET:/{organization}/attributes/{id}
     * @secure
     */
    userAttributeControllerFindAttributeById: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<AttributeDto, any>({
        path: `/${organization}/attributes/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Attributes
     * @name UserAttributeControllerUpdateAttribute
     * @summary Update an attribute
     * @request PATCH:/{organization}/attributes/{id}
     * @secure
     */
    userAttributeControllerUpdateAttribute: (
      id: number,
      organization: string,
      data: UpdateAttributeDto,
      params: RequestParams = {},
    ) =>
      this.request<AttributeDto, any>({
        path: `/${organization}/attributes/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Attributes
     * @name UserAttributeControllerDeleteAttribute
     * @summary Delete an attribute
     * @request DELETE:/{organization}/attributes/{id}
     * @secure
     */
    userAttributeControllerDeleteAttribute: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/attributes/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerFindUsers
     * @summary Get list of users
     * @request GET:/{organization}/users/admin
     * @secure
     */
    adminUserControllerFindUsers: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /**
         * Whether to include email verified users
         * @default null
         */
        emailVerified?: boolean;
        /**
         * Whether to include phone verified users
         * @default null
         */
        phoneVerified?: boolean;
        /**
         * Whether to include active users
         * @default null
         */
        active?: boolean;
        /** The organization to filter by */
        organizationId?: number;
        /** The first name to filter by */
        firstName?: string;
        /** The last name to filter by */
        lastName?: string;
        /** The email to filter by */
        email?: string;
        /** The phone to filter by */
        phone?: string;
        /** The user type to filter by */
        userTypeId?: number;
        /** The user role type to filter by. Use 0 to filter users without a role. */
        userRoleTypeId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AdminUserDto[];
        },
        any
      >({
        path: `/${organization}/users/admin`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerCreate
     * @summary Create user
     * @request POST:/{organization}/users/admin
     * @secure
     */
    adminUserControllerCreate: (
      organization: string,
      data: AdminCreateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminUserDto, any>({
        path: `/${organization}/users/admin`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerCreateRelationship
     * @summary Create user relationship
     * @request POST:/{organization}/users/admin/{userId}/relationship
     * @secure
     */
    adminUserControllerCreateRelationship: (
      userId: number,
      organization: string,
      data: AdminCreateUserRelationshipDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/${userId}/relationship`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerFindOne
     * @summary Get user details
     * @request GET:/{organization}/users/admin/{userId}
     * @secure
     */
    adminUserControllerFindOne: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<AdminUserDto, any>({
        path: `/${organization}/users/admin/${userId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerUpdate
     * @summary Update user details
     * @request PATCH:/{organization}/users/admin/{userId}
     * @secure
     */
    adminUserControllerUpdate: (
      userId: number,
      organization: string,
      data: AdminUpdateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<AdminUserDto, any>({
        path: `/${organization}/users/admin/${userId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerDeleteUser
     * @summary Delete user
     * @request DELETE:/{organization}/users/admin/{userId}
     * @secure
     */
    adminUserControllerDeleteUser: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/users/admin/${userId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerSetEnabled
     * @summary Set user enabled or disabled
     * @request POST:/{organization}/users/admin/set-enabled/{userId}
     * @secure
     */
    adminUserControllerSetEnabled: (
      userId: number,
      organization: string,
      data: {
        /** Whether to enable or disable the user */
        enabled?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/set-enabled/${userId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerResetPassword
     * @summary Reset user password
     * @request POST:/{organization}/users/admin/reset-password/{userId}
     * @secure
     */
    adminUserControllerResetPassword: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/reset-password/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerSetPasswordExpired
     * @summary Set user password expired
     * @request POST:/{organization}/users/admin/expire-password/{userId}
     * @secure
     */
    adminUserControllerSetPasswordExpired: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/expire-password/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerSetPassword
     * @summary Set user password
     * @request POST:/{organization}/users/admin/set-password/{userId}
     * @secure
     */
    adminUserControllerSetPassword: (
      userId: number,
      organization: string,
      data: AdminPasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/set-password/${userId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerForceLogout
     * @summary Force logout user
     * @request POST:/{organization}/users/admin/force-logout/{userId}
     * @secure
     */
    adminUserControllerForceLogout: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/force-logout/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerResetAccessCode
     * @summary Reset user access code
     * @request POST:/{organization}/users/admin/reset-access-code/{userId}
     * @secure
     */
    adminUserControllerResetAccessCode: (
      userId: number,
      organization: string,
      data: AdminAccessCodeDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/reset-access-code/${userId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerRemoveAccessCode
     * @summary Remove user access code
     * @request POST:/{organization}/users/admin/remove-access-code/{userId}
     * @secure
     */
    adminUserControllerRemoveAccessCode: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/remove-access-code/${userId}`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerCreateUserGuardian
     * @summary Create user guardian as administrator
     * @request POST:/{organization}/users/admin/{userId}/guardian
     * @secure
     */
    adminUserControllerCreateUserGuardian: (
      userId: number,
      organization: string,
      data: CreateUserGuardianDto,
      params: RequestParams = {},
    ) =>
      this.request<UserGuardianDto, any>({
        path: `/${organization}/users/admin/${userId}/guardian`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerUpdateUserGuardian
     * @summary Update user guardian as administrator
     * @request PATCH:/{organization}/users/admin/{userId}/guardian/{guardianId}
     * @secure
     */
    adminUserControllerUpdateUserGuardian: (
      userId: number,
      guardianId: number,
      organization: string,
      data: UpdateUserGuardianDto,
      params: RequestParams = {},
    ) =>
      this.request<UserGuardianDto, any>({
        path: `/${organization}/users/admin/${userId}/guardian/${guardianId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerGrantLocalSuperAdmin
     * @summary Grant Local Super Administrator privileges
     * @request POST:/{organization}/users/admin/{userId}/grant-local-super-admin
     * @secure
     */
    adminUserControllerGrantLocalSuperAdmin: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/${userId}/grant-local-super-admin`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerGrantLocalAdmin
     * @summary Grant Local Administrator privileges
     * @request POST:/{organization}/users/admin/{userId}/grant-local-admin
     * @secure
     */
    adminUserControllerGrantLocalAdmin: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/${userId}/grant-local-admin`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerCleanStudentStatistics
     * @summary Clean student statistics
     * @request POST:/{organization}/users/admin/{userId}/clean-student-statistics
     * @secure
     */
    adminUserControllerCleanStudentStatistics: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/${userId}/clean-student-statistics`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerCleanStudentData
     * @summary Clean student data
     * @request POST:/{organization}/users/admin/{userId}/clean-student-data
     * @secure
     */
    adminUserControllerCleanStudentData: (
      userId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/${userId}/clean-student-data`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Admin users
     * @name AdminUserControllerForceSetVerifiedAttributes
     * @summary Force set verified attributes
     * @request POST:/{organization}/users/admin/{userId}/force-set-verified-attributes
     * @secure
     */
    adminUserControllerForceSetVerifiedAttributes: (
      userId: number,
      organization: string,
      data: AdminVerifyAttributeDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/users/admin/${userId}/force-set-verified-attributes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Bookmark
     * @name BookmarkControllerCreate
     * @summary Create a new bookmark
     * @request POST:/{organization}/profile/bookmarks
     * @secure
     */
    bookmarkControllerCreate: (
      organization: string,
      data: CreateBookmarkDto,
      params: RequestParams = {},
    ) =>
      this.request<BookmarkDto, any>({
        path: `/${organization}/profile/bookmarks`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Bookmark
     * @name BookmarkControllerFindAll
     * @summary Get all bookmarks
     * @request GET:/{organization}/profile/bookmarks
     * @secure
     */
    bookmarkControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        bookmarkFolder?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: BookmarkDto[];
        },
        any
      >({
        path: `/${organization}/profile/bookmarks`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Bookmark
     * @name BookmarkControllerFindOne
     * @summary Get a bookmark by id
     * @request GET:/{organization}/profile/bookmarks/{id}
     * @secure
     */
    bookmarkControllerFindOne: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<BookmarkDto, any>({
        path: `/${organization}/profile/bookmarks/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Bookmark
     * @name BookmarkControllerUpdate
     * @summary Update a bookmark
     * @request PATCH:/{organization}/profile/bookmarks/{id}
     * @secure
     */
    bookmarkControllerUpdate: (
      id: string,
      organization: string,
      data: UpdateBookmarkDto,
      params: RequestParams = {},
    ) =>
      this.request<BookmarkDto, any>({
        path: `/${organization}/profile/bookmarks/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Bookmark
     * @name BookmarkControllerRemove
     * @summary Delete a bookmark
     * @request DELETE:/{organization}/profile/bookmarks/{id}
     * @secure
     */
    bookmarkControllerRemove: (
      id: string,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/profile/bookmarks/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Bookmark
     * @name BookmarkControllerReorderBookmarks
     * @summary Reorder bookmarks
     * @request POST:/{organization}/profile/bookmarks/reorder
     * @secure
     */
    bookmarkControllerReorderBookmarks: (
      organization: string,
      data: ReorderBookmarksDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/${organization}/profile/bookmarks/reorder`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Emails
     * @name EmailControllerSendInviteEmails
     * @summary Send invite emails
     * @request POST:/{organization}/emails/invite
     * @secure
     */
    emailControllerSendInviteEmails: (
      organization: string,
      data: InviteEmailsDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/emails/invite`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Emails
     * @name EmailControllerSendEmail
     * @summary Send email
     * @request GET:/{organization}/emails/send/{id}
     * @secure
     */
    emailControllerSendEmail: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/emails/send/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Payments
     * @name PaymentsControllerFindAll
     * @summary Get all payments
     * @request GET:/{organization}/payments
     * @secure
     */
    paymentsControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** @format date-time */
        purchaseDateStart?: string;
        /** @format date-time */
        purchaseDateEnd?: string;
        userId?: number;
        programId?: number;
        courseId?: number;
        classId?: number;
        isPaid?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: AdminUpdatedPaymentDto[];
        },
        any
      >({
        path: `/${organization}/payments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Payments
     * @name PaymentsControllerCreatePaymentIntent
     * @summary Create Stripe PaymentIntent for Elements
     * @request POST:/{organization}/payments/intent
     * @secure
     */
    paymentsControllerCreatePaymentIntent: (
      organization: string,
      data: PaymentProcessIntentDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/intent`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Payments
     * @name PaymentsControllerCreateSubscriptionCheckout
     * @summary Create Stripe subscription checkout session
     * @request POST:/{organization}/payments/subscriptions/checkout
     * @secure
     */
    paymentsControllerCreateSubscriptionCheckout: (
      organization: string,
      data: SubscriptionCheckoutDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/checkout`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Deletes a subscription plan. If it has active subscriptions, keeps the Stripe Price active. If no active subscriptions, archives the Stripe Price.
     *
     * @tags Payments
     * @name PaymentsControllerDeleteSubscriptionPlan
     * @summary Delete a subscription plan
     * @request DELETE:/{organization}/payments/subscriptions/plans/{id}
     * @secure
     */
    paymentsControllerDeleteSubscriptionPlan: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/plans/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Cancel a subscription. Can cancel immediately or at the end of the billing period.
     *
     * @tags Payments
     * @name PaymentsControllerCancelSubscription
     * @summary Cancel a subscription
     * @request DELETE:/{organization}/payments/subscriptions/{subscriptionId}
     * @secure
     */
    paymentsControllerCancelSubscription: (
      subscriptionId: number,
      organization: string,
      data: SubscriptionCancelDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/${subscriptionId}`,
        method: "DELETE",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Cancel a subscription that is currently in trial period. This will cancel immediately, ending the trial.
     *
     * @tags Payments
     * @name PaymentsControllerCancelTrialSubscription
     * @summary Cancel a trial subscription
     * @request DELETE:/{organization}/payments/subscriptions/trial/{subscriptionId}
     * @secure
     */
    paymentsControllerCancelTrialSubscription: (
      subscriptionId: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/trial/${subscriptionId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Payments
     * @name PaymentsControllerGetMySubscriptions
     * @summary Get current user's subscriptions
     * @request GET:/{organization}/payments/subscriptions/my-subscriptions
     * @secure
     */
    paymentsControllerGetMySubscriptions: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/my-subscriptions`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * @description Creates a new subscription plan for the organization. If no plans exist, creates a new Stripe Product. If a plan exists, uses the existing Product.
     *
     * @tags Payments
     * @name PaymentsControllerCreateSubscriptionPlan
     * @summary Create a new subscription plan
     * @request POST:/{organization}/payments/subscriptions/plans
     * @secure
     */
    paymentsControllerCreateSubscriptionPlan: (
      organization: string,
      data: CreateSubscriptionPlanDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/plans`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Payments
     * @name PaymentsControllerGetSubscriptionPlans
     * @summary Get available subscription plans for organization
     * @request GET:/{organization}/payments/subscriptions/plans
     * @secure
     */
    paymentsControllerGetSubscriptionPlans: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/plans`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * @description Updates the price of a subscription plan. Creates a new Stripe Price and updates all existing subscriptions to use it. The new price takes effect at the next billing cycle for existing subscribers.
     *
     * @tags Payments
     * @name PaymentsControllerUpdateSubscriptionPlanPrice
     * @summary Update subscription plan price
     * @request PATCH:/{organization}/payments/subscriptions/plans/{id}/price
     * @secure
     */
    paymentsControllerUpdateSubscriptionPlanPrice: (
      id: number,
      organization: string,
      data: UpdateSubscriptionPlanPriceDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/plans/${id}/price`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Updates whether a subscription plan is active or inactive. Inactive plans cannot be selected for new subscriptions.
     *
     * @tags Payments
     * @name PaymentsControllerUpdateSubscriptionPlanActive
     * @summary Update subscription plan active status
     * @request PATCH:/{organization}/payments/subscriptions/plans/{id}/active
     * @secure
     */
    paymentsControllerUpdateSubscriptionPlanActive: (
      id: number,
      organization: string,
      data: UpdateSubscriptionPlanActiveDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/plans/${id}/active`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Returns all subscription plans including inactive ones and soft-deleted plans with active subscriptions
     *
     * @tags Payments
     * @name PaymentsControllerGetAdminSubscriptionPlans
     * @summary Get all subscription plans for organization (admin)
     * @request GET:/{organization}/payments/subscriptions/plans/admin
     * @secure
     */
    paymentsControllerGetAdminSubscriptionPlans: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/plans/admin`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns all user subscriptions with user information
     *
     * @tags Payments
     * @name PaymentsControllerGetAdminUserSubscriptions
     * @summary Get all user subscriptions for organization (admin)
     * @request GET:/{organization}/payments/subscriptions/users/admin
     * @secure
     */
    paymentsControllerGetAdminUserSubscriptions: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/payments/subscriptions/users/admin`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Promo Codes
     * @name PromoCodesControllerApplyPromoCode
     * @summary Apply promo code to unpaid user courses
     * @request POST:/{organization}/promo-codes
     * @secure
     */
    promoCodesControllerApplyPromoCode: (
      organization: string,
      data: ApplyPromoCodeDto,
      params: RequestParams = {},
    ) =>
      this.request<PageDto, any>({
        path: `/${organization}/promo-codes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Promo Codes
     * @name PromoCodesControllerDeletePromoCode
     * @summary Remove promo code from unpaid user courses
     * @request DELETE:/{organization}/promo-codes
     * @secure
     */
    promoCodesControllerDeletePromoCode: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<PageDto, any>({
        path: `/${organization}/promo-codes`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Promo Codes
     * @name PromoCodesControllerFindAll
     * @summary Get all promo codes
     * @request GET:/{organization}/promo-codes/management/promo-codes
     * @secure
     */
    promoCodesControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Filter by specific course IDs. Use empty array [] to include all courses, including promo codes not tied to specific courses. */
        courseId?: number[];
        /** Filter by active/inactive status */
        active?: boolean;
        /** Filter by valid start date from (ISO date string) */
        validStartDateFrom?: string;
        /** Filter by valid start date to (ISO date string) */
        validStartDateTo?: string;
        /** Filter by valid end date from (ISO date string) */
        validEndDateFrom?: string;
        /** Filter by valid end date to (ISO date string) */
        validEndDateTo?: string;
        /** Filter by creation date from (ISO date string) */
        createdAtFrom?: string;
        /** Filter by creation date to (ISO date string) */
        createdAtTo?: string;
        /** Filter by specific promo code */
        promoCode?: string;
        /** Filter by minimum discount value (dollar amount) */
        discountValueFrom?: number;
        /** Filter by maximum discount value (dollar amount) */
        discountValueTo?: number;
        /** Filter by minimum discount percentage */
        discountPercentageFrom?: number;
        /** Filter by maximum discount percentage */
        discountPercentageTo?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: PromoCodeExtendedDto[];
        },
        any
      >({
        path: `/${organization}/promo-codes/management/promo-codes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Promo Codes
     * @name PromoCodesControllerFindOne
     * @summary Get a promo code
     * @request GET:/{organization}/promo-codes/management/{id}
     * @secure
     */
    promoCodesControllerFindOne: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<PromoCodeExtendedDto, any>({
        path: `/${organization}/promo-codes/management/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Promo Codes
     * @name PromoCodesControllerUpdate
     * @summary Update a promo code
     * @request PATCH:/{organization}/promo-codes/management/{id}
     * @secure
     */
    promoCodesControllerUpdate: (
      id: number,
      organization: string,
      data: UpdatePromoCodeDto,
      params: RequestParams = {},
    ) =>
      this.request<PromoCodeExtendedDto, any>({
        path: `/${organization}/promo-codes/management/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Promo Codes
     * @name PromoCodesControllerDelete
     * @summary Delete a promo code
     * @request DELETE:/{organization}/promo-codes/management/{id}
     * @secure
     */
    promoCodesControllerDelete: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/${organization}/promo-codes/management/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Promo Codes
     * @name PromoCodesControllerCreate
     * @summary Create a promo code
     * @request POST:/{organization}/promo-codes/management
     * @secure
     */
    promoCodesControllerCreate: (
      organization: string,
      data: CreatePromoCodeDto,
      params: RequestParams = {},
    ) =>
      this.request<PromoCodeExtendedDto, any>({
        path: `/${organization}/promo-codes/management`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name EventsControllerCreate
     * @summary Create a new event
     * @request POST:/{organization}/events
     * @secure
     */
    eventsControllerCreate: (
      organization: string,
      data: CreateEventDto,
      params: RequestParams = {},
    ) =>
      this.request<EventDto, any>({
        path: `/${organization}/events`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name EventsControllerFindAll
     * @summary Get all events
     * @request GET:/{organization}/events
     * @secure
     */
    eventsControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EventDto[];
        },
        any
      >({
        path: `/${organization}/events`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name EventsControllerUpdate
     * @summary Update an event
     * @request PATCH:/{organization}/events/{id}
     * @secure
     */
    eventsControllerUpdate: (
      id: number,
      organization: string,
      data: UpdateEventDto,
      params: RequestParams = {},
    ) =>
      this.request<EventDto, any>({
        path: `/${organization}/events/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForAdminClasses
     * @summary Get all classes enums
     * @request GET:/{organization}/dynamic/filters/admin/classes
     * @secure
     */
    dynamicFiltersControllerFindAllForAdminClasses: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        isTemplate?: boolean;
        courseId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/admin/classes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForAdminCourses
     * @summary Get all courses enums
     * @request GET:/{organization}/dynamic/filters/admin/courses
     * @secure
     */
    dynamicFiltersControllerFindAllForAdminCourses: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        programId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/admin/courses`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForAdminLessons
     * @summary Get all lessons enums
     * @request GET:/{organization}/dynamic/filters/admin/lessons
     * @secure
     */
    dynamicFiltersControllerFindAllForAdminLessons: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** The ID of the class to filter lessons by */
        classId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/admin/lessons`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForAdminAssignments
     * @summary Get all assignments enums
     * @request GET:/{organization}/dynamic/filters/admin/assignments
     * @secure
     */
    dynamicFiltersControllerFindAllForAdminAssignments: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** The ID of the class to filter assignments by */
        classId?: number;
        /** The ID of the lesson to filter assignments by */
        lessonId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/admin/assignments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForAdminCoaches
     * @summary Get all coaches enums
     * @request GET:/{organization}/dynamic/filters/admin/coaches
     * @secure
     */
    dynamicFiltersControllerFindAllForAdminCoaches: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Include no coach */
        includeNoCoach?: boolean;
        classId?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/admin/coaches`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForAdminStudents
     * @summary Get all students enums
     * @request GET:/{organization}/dynamic/filters/admin/students
     * @secure
     */
    dynamicFiltersControllerFindAllForAdminStudents: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/admin/students`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForAdminKnowledgePointClassifications
     * @summary Get all knowledge point classifications enums
     * @request GET:/{organization}/dynamic/filters/admin/knowledge-point-classifications
     * @secure
     */
    dynamicFiltersControllerFindAllForAdminKnowledgePointClassifications: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/admin/knowledge-point-classifications`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForCoachAssignmentClassifications
     * @summary Get all assignment classifications enums
     * @request GET:/{organization}/dynamic/filters/coach/assignment-classifications
     * @secure
     */
    dynamicFiltersControllerFindAllForCoachAssignmentClassifications: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/coach/assignment-classifications`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForCoachStudents
     * @summary Get all students enums for coach
     * @request GET:/{organization}/dynamic/filters/coach/students
     * @secure
     */
    dynamicFiltersControllerFindAllForCoachStudents: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/coach/students`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForCoachLessons
     * @summary Get all lessons enums for coach
     * @request GET:/{organization}/dynamic/filters/coach/lessons
     * @secure
     */
    dynamicFiltersControllerFindAllForCoachLessons: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Optional include tokens; ignored for this endpoint */
        include?: string;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        assignmentStatus?: a[][];
        assignmentProgress?: a[][];
        assignmentType?: a[][];
        classTopic?: a[][];
        student?: a[][];
        coach?: a[][];
        class?: a[][];
        dueDateWeek?: a[][];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/coach/lessons`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllWeekNumbersForCoach
     * @summary Get all week numbers enums for coach
     * @request GET:/{organization}/dynamic/filters/coach/week-numbers
     * @secure
     */
    dynamicFiltersControllerFindAllWeekNumbersForCoach: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** Optional include tokens; ignored for this endpoint */
        include?: string;
        assignmentFrom?: string;
        assignmentTo?: string;
        dueDateFrom?: string;
        dueDateTo?: string;
        feedbackDateFrom?: string;
        feedbackDateTo?: string;
        assignmentStatus?: a[][];
        assignmentProgress?: a[][];
        assignmentType?: a[][];
        classTopic?: a[][];
        student?: a[][];
        coach?: a[][];
        class?: a[][];
        dueDateWeek?: a[][];
        active?: boolean;
        closed?: boolean;
        sortType?: ASSIGNMENT_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/coach/week-numbers`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dynamic Filters (enums), Common
     * @name DynamicFiltersControllerFindAllForStudentsLessons
     * @summary Get all lessons enums for students
     * @request GET:/{organization}/dynamic/filters/student/lessons
     * @secure
     */
    dynamicFiltersControllerFindAllForStudentsLessons: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        active?: boolean;
        closed?: boolean;
        archive?: boolean;
        sortType?: CLASS_TOPIC_SORT_TYPE;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: EnumDto[];
        },
        any
      >({
        path: `/${organization}/dynamic/filters/student/lessons`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Search
     * @name SearchControllerSearch
     * @summary Search for documents
     * @request GET:/{organization}/search
     * @secure
     */
    searchControllerSearch: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        globalSearch?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: SearchResultDto[];
        },
        any
      >({
        path: `/${organization}/search`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Authorization
     * @name AuthControllerLoginUsernamePassword
     * @request POST:/{organization}/auth/login/username-password
     */
    authControllerLoginUsernamePassword: (
      organization: string,
      data: UsernamePasswordLoginDto,
      params: RequestParams = {},
    ) =>
      this.request<CognitoCustomAuth, any>({
        path: `/${organization}/auth/login/username-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Authorization
     * @name AuthControllerLoginCode
     * @request POST:/{organization}/auth/login/code
     */
    authControllerLoginCode: (
      organization: string,
      data: GlobalTokenLoginDto,
      params: RequestParams = {},
    ) =>
      this.request<CognitoCustomAuth, any>({
        path: `/${organization}/auth/login/code`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name StatisticsControllerGetMatrixForStudent
     * @summary Get matrix for student
     * @request GET:/{organization}/statistics/student/matrix
     * @secure
     */
    statisticsControllerGetMatrixForStudent: (
      organization: string,
      query: {
        /** @format date-time */
        dateFrom: string;
        /** @format date-time */
        dateTo: string;
        /** Array of comma-separated class IDs */
        classIds?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<AggregatedMatrixDto, any>({
        path: `/${organization}/statistics/student/matrix`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name StatisticsControllerGetInsightsForStudent
     * @summary Get statistics insights for student
     * @request GET:/{organization}/statistics/student/insights
     * @secure
     */
    statisticsControllerGetInsightsForStudent: (
      organization: string,
      query: {
        /** @format date-time */
        dateFrom: string;
        /** @format date-time */
        dateTo: string;
        /** Array of comma-separated class IDs */
        classIds?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<StatisticDto, any>({
        path: `/${organization}/statistics/student/insights`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name StatisticsControllerGetRubricsForStudent
     * @summary Get rubrics for student
     * @request GET:/{organization}/statistics/student/rubrics
     * @secure
     */
    statisticsControllerGetRubricsForStudent: (
      organization: string,
      query: {
        /** @format date-time */
        dateFrom: string;
        /** @format date-time */
        dateTo: string;
        /** Array of comma-separated class IDs */
        classIds?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<GroupedStatisticRubricDto, any>({
        path: `/${organization}/statistics/student/rubrics`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name StatisticsControllerGetMatrixForCoach
     * @summary Get matrix for coach's students
     * @request GET:/{organization}/statistics/coach/matrix
     * @secure
     */
    statisticsControllerGetMatrixForCoach: (
      organization: string,
      query: {
        /** @format date-time */
        dateFrom: string;
        /** @format date-time */
        dateTo: string;
        /** Array of comma-separated class IDs */
        classIds?: number[];
        /** Array of comma-separated student IDs */
        studentIds?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<AggregatedMatrixDto, any>({
        path: `/${organization}/statistics/coach/matrix`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name StatisticsControllerGetInsightsForCoach
     * @summary Get statistics insights for coach's students
     * @request GET:/{organization}/statistics/coach/insights
     * @secure
     */
    statisticsControllerGetInsightsForCoach: (
      organization: string,
      query: {
        /** @format date-time */
        dateFrom: string;
        /** @format date-time */
        dateTo: string;
        /** Array of comma-separated class IDs */
        classIds?: number[];
        /** Array of comma-separated student IDs */
        studentIds?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<StatisticDto, any>({
        path: `/${organization}/statistics/coach/insights`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Global Endpoints
     * @name StatisticsControllerGetRubricsForCoach
     * @summary Get statistics insights for coach's students
     * @request GET:/{organization}/statistics/coach/rubrics
     * @secure
     */
    statisticsControllerGetRubricsForCoach: (
      organization: string,
      query: {
        /** @format date-time */
        dateFrom: string;
        /** @format date-time */
        dateTo: string;
        /** Array of comma-separated class IDs */
        classIds?: number[];
        /** Array of comma-separated student IDs */
        studentIds?: number[];
      },
      params: RequestParams = {},
    ) =>
      this.request<GroupedStatisticRubricDto, any>({
        path: `/${organization}/statistics/coach/rubrics`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationsControllerFindAll
     * @summary Get notifications for the current user
     * @request GET:/{organization}/notifications
     * @secure
     */
    notificationsControllerFindAll: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        acknowledged?: boolean;
        createdFrom?: string;
        createdTo?: string;
        recordTypeId?: a[][];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: any[];
        },
        any
      >({
        path: `/${organization}/notifications`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationsControllerFindAllEmails
     * @summary Get all email notifications for the current user
     * @request GET:/{organization}/notifications/emails
     * @secure
     */
    notificationsControllerFindAllEmails: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        acknowledged?: boolean;
        createdFrom?: string;
        createdTo?: string;
        recordTypeId?: a[][];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: any[];
        },
        any
      >({
        path: `/${organization}/notifications/emails`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationsControllerDismissNotification
     * @summary Acknowledge a notification
     * @request PATCH:/{organization}/notifications/dismiss/{id}
     * @secure
     */
    notificationsControllerDismissNotification: (
      id: number,
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<boolean, any>({
        path: `/${organization}/notifications/dismiss/${id}`,
        method: "PATCH",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dashboard
     * @name StudentControllerGetStudentDashboard
     * @summary Get dashboard data for student
     * @request GET:/{organization}/dashboard/student
     * @secure
     */
    studentControllerGetStudentDashboard: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<StudentDashboardDto, any>({
        path: `/${organization}/dashboard/student`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dashboard
     * @name StudentControllerGetStudentCalendar
     * @summary Get calendar data for student
     * @request GET:/{organization}/dashboard/student/calendar
     * @secure
     */
    studentControllerGetStudentCalendar: (
      organization: string,
      query: {
        dueDateFrom: string;
        dueDateTo: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<CalendarDto, any>({
        path: `/${organization}/dashboard/student/calendar`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Dashboard
     * @name AdministratorControllerGetAdministratorDashboard
     * @summary Get dashboard data for letterly administrator
     * @request GET:/{organization}/dashboard/administrator
     * @secure
     */
    administratorControllerGetAdministratorDashboard: (
      organization: string,
      params: RequestParams = {},
    ) =>
      this.request<AdministratorDashboardDto, any>({
        path: `/${organization}/dashboard/administrator`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  static = {
    /**
     * No description
     *
     * @tags Organizations, RobotsTxt
     * @name RobotsControllerFindOne
     * @summary Get a robots.txt for the specific host
     * @request GET:/static/robots
     */
    robotsControllerFindOne: (
      query: {
        host: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<string, any>({
        path: `/static/robots`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Languages, Common
     * @name LanguageControllerGetSupportedLanguages
     * @summary List of supported languages
     * @request GET:/static/languages
     */
    languageControllerGetSupportedLanguages: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: LanguageDto[];
        },
        any
      >({
        path: `/static/languages`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Publication Types, Common
     * @name PublicationTypeControllerFindAll
     * @summary Get all publication types
     * @request GET:/static/publication-types
     */
    publicationTypeControllerFindAll: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: PublicationTypeDto[];
        },
        any
      >({
        path: `/static/publication-types`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name UserTypeControllerGetSupportedLanguages
     * @summary List of supported user types
     * @request GET:/static/users/types
     */
    userTypeControllerGetSupportedLanguages: (
      organization: string,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        /** Filter roles based on the provided user type privilege */
        userType?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: UserTypeDto[];
        },
        any
      >({
        path: `/static/users/types`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Viral Loops Static
     * @name ViralLoopsStaticControllerHandleViralLoopsWebhook
     * @request POST:/static/viral-loops/webhooks/viral-loops
     */
    viralLoopsStaticControllerHandleViralLoopsWebhook: (
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/static/viral-loops/webhooks/viral-loops`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Password policies, Common
     * @name PasswordPolicyControllerFindAll
     * @summary Get all password policies
     * @request GET:/static/password-policies
     */
    passwordPolicyControllerFindAll: (params: RequestParams = {}) =>
      this.request<PasswordPolicyDto, any>({
        path: `/static/password-policies`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Payments Static
     * @name PaymentsStaticControllerHandleStripeWebhook
     * @request POST:/static/payments/webhooks/stripe
     */
    paymentsStaticControllerHandleStripeWebhook: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/payments/webhooks/stripe`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Color Bands, Common
     * @name ColorBandControllerFindAll
     * @summary Get all color bands
     * @request GET:/static/color-bands
     */
    colorBandControllerFindAll: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: ColorBandDto[];
        },
        any
      >({
        path: `/static/color-bands`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Filters (enums), Common
     * @name FiltersControllerFindAll
     * @request GET:/static/filters
     * @secure
     */
    filtersControllerFindAll: (
      query?: {
        /**
         * Organization slug (if empty, data that base on organization will return empty array)
         * @example "test"
         */
        organization?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<FiltersDto, any>({
        path: `/static/filters`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Filters (enums), Common
     * @name FiltersControllerFindAllForCoach
     * @request GET:/static/filters/coach
     * @secure
     */
    filtersControllerFindAllForCoach: (
      query?: {
        /**
         * Organization slug (if empty, data that base on organization will return empty array)
         * @example "test"
         */
        organization?: string;
        /** Class ID */
        classId?: number;
        /** Class Topic ID */
        classTopicId?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<FiltersDto, any>({
        path: `/static/filters/coach`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Filters (enums), Common
     * @name FiltersControllerFindAllForAdmin
     * @request GET:/static/filters/admin
     * @secure
     */
    filtersControllerFindAllForAdmin: (
      query: {
        /**
         * Organization slug (if empty, data that base on organization will return empty array)
         * @example "test"
         */
        organization?: string;
        includeInactive: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<FiltersDto, any>({
        path: `/static/filters/admin`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Address lists, Common
     * @name CountryControllerFindAll
     * @summary Get all countries
     * @request GET:/static/countries
     */
    countryControllerFindAll: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: CountryDto[];
        },
        any
      >({
        path: `/static/countries`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Address lists, Common
     * @name StateProvinceControllerFindAll
     * @summary Get all state/provinces for a country
     * @request GET:/static/countries/{countryId}/state-provinces
     */
    stateProvinceControllerFindAll: (
      countryId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: StateProvinceDto[];
        },
        any
      >({
        path: `/static/countries/${countryId}/state-provinces`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Address lists, Common
     * @name CityControllerFindAll
     * @summary Get all cities
     * @request GET:/static/countries/{countryId}/state-provinces/{stateProvinceId}/cities
     */
    cityControllerFindAll: (
      countryId: number,
      stateProvinceId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: CityDto[];
        },
        any
      >({
        path: `/static/countries/${countryId}/state-provinces/${stateProvinceId}/cities`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Address lists, Common
     * @name PostalCodeControllerFindAll
     * @summary Get all cities
     * @request GET:/static/countries/{countryId}/state-provinces/{stateProvinceId}/postal-codes
     */
    postalCodeControllerFindAll: (
      countryId: number,
      stateProvinceId: number,
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: PostalCodeDto[];
        },
        any
      >({
        path: `/static/countries/${countryId}/state-provinces/${stateProvinceId}/postal-codes`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Timezones, Common
     * @name TimezoneControllerFindAll
     * @summary Get all timezones
     * @request GET:/static/timezones
     */
    timezoneControllerFindAll: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        search?: string;
        /** If true, returns only common timezones. If false, returns full list of timezones. */
        defaultTimezones?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: TimeZoneDto[];
        },
        any
      >({
        path: `/static/timezones`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Debug
     * @name DebugControllerDebug
     * @request GET:/static/debug
     */
    debugControllerDebug: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/debug`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Maintenance
     * @name MaintenanceControllerEmailTest
     * @summary Send a test email
     * @request POST:/static/maintenance/email
     * @secure
     */
    maintenanceControllerEmailTest: (
      organization: string,
      data: {
        /** @example "test@example.com" */
        email?: string;
        /** @example "John Doe" */
        name?: string;
        /** @example "Test Email" */
        subject?: string;
        /** @example "This is a test email" */
        content?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/static/maintenance/email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sentry
     * @name SentryControllerGetSentry
     * @request GET:/static/sentry
     */
    sentryControllerGetSentry: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/sentry`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sentry
     * @name SentryControllerGetBadRequest
     * @request GET:/static/sentry/bad-request
     */
    sentryControllerGetBadRequest: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/sentry/bad-request`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sentry
     * @name SentryControllerGetBadGateway
     * @request GET:/static/sentry/bad-gateway
     */
    sentryControllerGetBadGateway: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/sentry/bad-gateway`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sentry
     * @name SentryControllerGetInternalServerError
     * @request GET:/static/sentry/internal-server-error
     */
    sentryControllerGetInternalServerError: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/sentry/internal-server-error`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sentry
     * @name SentryControllerGetNotFound
     * @request GET:/static/sentry/not-found
     */
    sentryControllerGetNotFound: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/sentry/not-found`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sentry
     * @name SentryControllerGetUnauthorized
     * @request GET:/static/sentry/unauthorized
     */
    sentryControllerGetUnauthorized: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/sentry/unauthorized`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sentry
     * @name SentryControllerGetForbidden
     * @request GET:/static/sentry/forbidden
     */
    sentryControllerGetForbidden: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/static/sentry/forbidden`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags AuthEvents (debug)
     * @name AuthEventsControllerFindAll
     * @summary Get all auth events
     * @request GET:/static/auth-events
     * @secure
     */
    authEventsControllerFindAll: (
      query?: {
        /**
         * The start date of the range to filter the events
         * @format date-time
         */
        dateFrom?: string;
        /**
         * The end date of the range to filter the events
         * @format date-time
         */
        dateTo?: string;
        /** The organization to filter the events */
        organization?: string;
        /** The user to filter the events */
        user?: string;
        /** The event to filter the events */
        event?: string;
        /** The data to filter the events */
        data?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AuthEvent[], any>({
        path: `/static/auth-events`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags AuthEvents (debug)
     * @name AuthEventsControllerCreate
     * @summary Create an auth event
     * @request POST:/static/auth-events
     */
    authEventsControllerCreate: (
      data: CreateAuthEventDto,
      params: RequestParams = {},
    ) =>
      this.request<AuthEvent, any>({
        path: `/static/auth-events`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Social Login (For Cognito)
     * @name SocialLoginControllerGetSocialLogin
     * @summary Get a social login by hash
     * @request GET:/static/social-login/{hash}
     */
    socialLoginControllerGetSocialLogin: (
      hash: string,
      params: RequestParams = {},
    ) =>
      this.request<SocialLoginDto, any>({
        path: `/static/social-login/${hash}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Social Login (For Cognito)
     * @name SocialLoginControllerCreateSocialLogin
     * @summary Create a new social login
     * @request POST:/static/social-login
     */
    socialLoginControllerCreateSocialLogin: (
      data: CreateSocialLoginDto,
      params: RequestParams = {},
    ) =>
      this.request<SocialLoginDto, any>({
        path: `/static/social-login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Social Login (For Cognito)
     * @name SocialLoginControllerUpdateSocialLogin
     * @summary Update a social login
     * @request PATCH:/static/social-login/confirm
     * @secure
     */
    socialLoginControllerUpdateSocialLogin: (
      data: UpdateSocialLoginDto,
      params: RequestParams = {},
    ) =>
      this.request<SocialLoginDto, any>({
        path: `/static/social-login/confirm`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name HooksControllerProviderLink
     * @summary Link a provider (SSO account) to a user
     * @request POST:/static/hooks/link/{provider}
     */
    hooksControllerProviderLink: (
      provider: string,
      data: LinkDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/static/hooks/link/${provider}`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  users = {
    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerFindOne
     * @summary Get user profile
     * @request GET:/users/global/profile
     * @secure
     */
    userGlobalControllerFindOne: (params: RequestParams = {}) =>
      this.request<GetUserDto, any>({
        path: `/users/global/profile`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerUpdate
     * @summary Update user profile
     * @request PATCH:/users/global/profile
     * @secure
     */
    userGlobalControllerUpdate: (
      data: UpdateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<GetUserDto, any>({
        path: `/users/global/profile`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerFindBasicInfo
     * @summary Get user profile basic info
     * @request GET:/users/global/profile/basic
     * @secure
     */
    userGlobalControllerFindBasicInfo: (params: RequestParams = {}) =>
      this.request<BasicUserDto, any>({
        path: `/users/global/profile/basic`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerUpdateFirstLogin
     * @summary Update user first login flag
     * @request PATCH:/users/global/profile/first-login
     * @secure
     */
    userGlobalControllerUpdateFirstLogin: (params: RequestParams = {}) =>
      this.request<StatusDto, any>({
        path: `/users/global/profile/first-login`,
        method: "PATCH",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerChangePassword
     * @summary Change user password
     * @request POST:/users/global/change-password
     * @secure
     */
    userGlobalControllerChangePassword: (
      data: ChangePasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<UserDto, any>({
        path: `/users/global/change-password`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerChangeEmail
     * @summary Change user email
     * @request POST:/users/global/change-email
     * @secure
     */
    userGlobalControllerChangeEmail: (
      data: ChangeEmailDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/users/global/change-email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerConfirmAccountLostPassword
     * @summary Confirm account lost password
     * @request POST:/users/global/confirm-account-lost-password
     */
    userGlobalControllerConfirmAccountLostPassword: (
      data: ConfirmAccountLostPasswordDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/users/global/confirm-account-lost-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerConfirmChangeEmail
     * @summary Confirm change of user email
     * @request POST:/users/global/confirm-change-email
     * @secure
     */
    userGlobalControllerConfirmChangeEmail: (
      data: ConfirmChangeEmailDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/users/global/confirm-change-email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerChangePhone
     * @summary Change user phone number
     * @request POST:/users/global/change-phone
     * @secure
     */
    userGlobalControllerChangePhone: (
      data: ChangePhoneDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/users/global/change-phone`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerConfirmChangePhone
     * @summary Confirm change of user phone number
     * @request POST:/users/global/confirm-change-phone
     * @secure
     */
    userGlobalControllerConfirmChangePhone: (
      data: ConfirmChangePhoneDto,
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/users/global/confirm-change-phone`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerResetAccessCode
     * @summary Reset user access code
     * @request POST:/users/global/reset-access-code
     * @secure
     */
    userGlobalControllerResetAccessCode: (params: RequestParams = {}) =>
      this.request<StatusDto, any>({
        path: `/users/global/reset-access-code`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerResendEmailConfirmationCode
     * @summary Resend email confirmation code
     * @request POST:/users/global/resend-email-confirmation-code
     * @secure
     */
    userGlobalControllerResendEmailConfirmationCode: (
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/users/global/resend-email-confirmation-code`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users Global
     * @name UserGlobalControllerResendPhoneConfirmationCode
     * @summary Resend phone confirmation code
     * @request POST:/users/global/resend-phone-confirmation-code
     * @secure
     */
    userGlobalControllerResendPhoneConfirmationCode: (
      params: RequestParams = {},
    ) =>
      this.request<StatusDto, any>({
        path: `/users/global/resend-phone-confirmation-code`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  notifications = {
    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationsGlobalControllerFindAllGlobalNotifications
     * @summary Get all global notifications
     * @request GET:/notifications/global
     * @secure
     */
    notificationsGlobalControllerFindAllGlobalNotifications: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        acknowledged?: boolean;
        createdFrom?: string;
        createdTo?: string;
        recordTypeId?: a[][];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: any[];
        },
        any
      >({
        path: `/notifications/global`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationsGlobalControllerFindAllEmails
     * @summary Get all global email notifications for the current user
     * @request GET:/notifications/global/emails
     * @secure
     */
    notificationsGlobalControllerFindAllEmails: (
      query?: {
        /** @default "ASC" */
        order?: "ASC" | "DESC";
        /**
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * @min 1
         * @max 100
         * @default 10
         */
        take?: number;
        acknowledged?: boolean;
        createdFrom?: string;
        createdTo?: string;
        recordTypeId?: a[][];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        PageDto & {
          data?: any[];
        },
        any
      >({
        path: `/notifications/global/emails`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationsGlobalControllerDismissNotification
     * @summary Acknowledge a notification
     * @request PATCH:/notifications/global/dismiss/{id}
     * @secure
     */
    notificationsGlobalControllerDismissNotification: (
      id: number,
      params: RequestParams = {},
    ) =>
      this.request<boolean, any>({
        path: `/notifications/global/dismiss/${id}`,
        method: "PATCH",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  url = {
    /**
     * No description
     *
     * @tags URL shortener
     * @name UrlControllerFindAttributeById
     * @summary Get an url
     * @request GET:/url/{code}
     */
    urlControllerFindAttributeById: (
      code: string,
      query: {
        /** Custom query param to be added to the url as confirmationCode */
        c: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/url/${code}`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @tags URL shortener
     * @name UrlControllerCreateUrl
     * @summary Create an url
     * @request POST:/url
     */
    urlControllerCreateUrl: (data: CreateUrlDto, params: RequestParams = {}) =>
      this.request<UrlDto, any>({
        path: `/url`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
}
