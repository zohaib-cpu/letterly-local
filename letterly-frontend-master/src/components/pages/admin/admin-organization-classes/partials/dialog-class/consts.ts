export const FORM_FIELD = {
  CLASS_COACH: 'classCoach',
  CLASS_COURSES: 'courses',
  CLASS_DESCRIPTION: 'description',
  CLASS_TYPE: 'type',
  CLASS_NAME: 'className',
  CLASS_PICTURE: 'classPicture',
  CLASS_LARGE_PICTURE: 'classLargePicture',
  CLASS_SMALL_PICTURE: 'classSmallPicture',
  CLASS_STUDENT_FILES: 'classStudentFiles',
  CLASS_COACH_FILES: 'classCoachFiles',
  CLASS_START_DATE: 'classStartDate',
  CLASS_START_TIME: 'classStartTime',
  CLASS_END_DATE: 'classEndDate',
  CLASS_END_TIME: 'classEndTime',
  CLONE_CLASS: 'clone_class',
  RUBRIC: 'rubric',
  CLASS_STATUS: {
    ACTIVE: 'active',
    CLOSED: 'closed',
    ARCHIVED: 'archived',
    TEMPLATE: 'template'
  } as const,
  ORDER: 'order',
  CLASS_OVERVIEW: 'classOverview',
  WHAT_YOULL_LEARN: 'whatYoullLearn',
  BYLINE_TEXT: 'bylineText',
  SHOW_UPGRADE_TO_BOOTCAMP: 'showUpgradeToBootcamp',
  SHOW_INSTRUCTOR_ON_BYLINE: 'showInstructorOnByline',
  RELATED_BOOTCAMP_COURSE_ID: 'relatedBootcampCourseId'
} as const

export const DESCRIPTION_MAX_CHAR = 100

export const FORM_LABEL = {
  [FORM_FIELD.CLASS_COACH]: 'Coach',
  [FORM_FIELD.CLASS_DESCRIPTION]: 'Course Description (short)',
  [FORM_FIELD.CLASS_NAME]: 'Class name',
  [FORM_FIELD.CLASS_PICTURE]: 'Picture',
  [FORM_FIELD.CLASS_LARGE_PICTURE]: 'Large Picture',
  [FORM_FIELD.CLASS_SMALL_PICTURE]: 'Small picture',
  [FORM_FIELD.CLASS_STUDENT_FILES]: 'Student Files',
  [FORM_FIELD.CLASS_COACH_FILES]: 'Coach Files',
  [FORM_FIELD.CLASS_START_DATE]: 'Class Start date',
  [FORM_FIELD.CLASS_START_TIME]: 'Class Start time',
  [FORM_FIELD.CLASS_END_DATE]: 'Class End date',
  [FORM_FIELD.CLASS_END_TIME]: 'Class End time',
  [FORM_FIELD.CLASS_STATUS.ACTIVE]: 'Active',
  [FORM_FIELD.CLASS_STATUS.CLOSED]: 'Closed',
  [FORM_FIELD.CLASS_STATUS.ARCHIVED]: 'Archived',
  [FORM_FIELD.CLONE_CLASS]: 'Clone class',
  [FORM_FIELD.CLASS_STATUS.TEMPLATE]: 'Template',
  [FORM_FIELD.ORDER]: 'Order',
  [FORM_FIELD.RUBRIC]: 'Rubric Name',
  [FORM_FIELD.CLASS_COURSES]: 'Select Course',
  [FORM_FIELD.CLASS_OVERVIEW]: 'Course Overview (long)',
  [FORM_FIELD.WHAT_YOULL_LEARN]: "What You'll Learn",
  [FORM_FIELD.BYLINE_TEXT]: 'Byline Text',
  [FORM_FIELD.SHOW_UPGRADE_TO_BOOTCAMP]: 'Show Upgrade to Bootcamp',
  [FORM_FIELD.SHOW_INSTRUCTOR_ON_BYLINE]: 'Show Instructor on Byline',
  [FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID]: 'Related Bootcamp Course',
  CLASS_STATUS_GROUP: 'Class status:'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.CLASS_COACH]: 'Select coach',
  [FORM_FIELD.CLASS_DESCRIPTION]: 'Enter description',
  [FORM_FIELD.CLASS_NAME]: 'Enter class name',
  [FORM_FIELD.CLASS_PICTURE]: 'Upload picture',
  [FORM_FIELD.CLASS_LARGE_PICTURE]: 'Upload large picture',
  [FORM_FIELD.CLASS_SMALL_PICTURE]: 'Upload small picture',
  [FORM_FIELD.CLASS_STUDENT_FILES]: 'Upload student files',
  [FORM_FIELD.CLASS_COACH_FILES]: 'Upload coach files',
  [FORM_FIELD.CLASS_START_DATE]: 'Select start date',
  [FORM_FIELD.CLASS_START_TIME]: 'Select start time',
  [FORM_FIELD.CLASS_END_DATE]: 'Select end date',
  [FORM_FIELD.CLASS_END_TIME]: 'Select end time',
  [FORM_FIELD.ORDER]: 'Enter order',
  [FORM_FIELD.RUBRIC]: 'Select rubric name',
  [FORM_FIELD.CLASS_COURSES]: 'Select courses',
  [FORM_FIELD.CLONE_CLASS]: 'Select clone class',
  [FORM_FIELD.CLASS_OVERVIEW]:
    'Enter course overview (formatted text with paragraphs and bullet points)',
  [FORM_FIELD.WHAT_YOULL_LEARN]: 'Enter learning objective',
  [FORM_FIELD.BYLINE_TEXT]: 'Enter text to display in byline',
  [FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID]: 'Select bootcamp course'
} as const

export const ERROR_MESSAGES = {
  CLASS_END_DATE_FUTURE: 'End date cannot be in the past',
  CLASS_END_DATE_AFTER_START: 'End date must be after start date'
} as const

export const CLASS_STATUS_CONFIG = Object.entries(FORM_FIELD.CLASS_STATUS).map(([key, value]) => ({
  name: value,
  label: key.charAt(0) + key.slice(1).toLowerCase(),
  switchName: value
}))
