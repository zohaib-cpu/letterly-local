export const SHARED_FORM_FIELD = {
  SMS_NOTIFICATION_AGREEMENT: 'sms_notification_agreement',
  TEMPORARY_PASSWORD: 'temporary_password',
  OLD_PASSWORD: 'old_password',
  NEW_PASSWORD: 'new_password',
  CONFIRM_PASSWORD: 'confirm_password',
  IS_DOWNLOADABLE: 'is_downloadable',
  PHONE_NUMBER: 'phone_number',
  CLASS_TOPIC: 'class_topic',
  CLASS: 'class'
} as const

export const SHARED_FORM_LABEL = {
  [SHARED_FORM_FIELD.TEMPORARY_PASSWORD]: 'Temporary Password',
  [SHARED_FORM_FIELD.OLD_PASSWORD]: 'Old Password',
  [SHARED_FORM_FIELD.CLASS]: 'Class',
  [SHARED_FORM_FIELD.CLASS_TOPIC]: 'Class Topic',
  [SHARED_FORM_FIELD.NEW_PASSWORD]: 'New Password',
  [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: 'Confirm Password',
  [SHARED_FORM_FIELD.IS_DOWNLOADABLE]: 'Downloadable',
  [SHARED_FORM_FIELD.PHONE_NUMBER]: 'Phone number'
} as const

export const SHARED_FORM_PLACEHOLDER = {
  [SHARED_FORM_FIELD.TEMPORARY_PASSWORD]: 'Enter temporary password (provided in email)',
  [SHARED_FORM_FIELD.OLD_PASSWORD]: 'Enter old password',
  [SHARED_FORM_FIELD.NEW_PASSWORD]: 'Enter password',
  [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: 'Enter password',
  [SHARED_FORM_FIELD.CLASS_TOPIC]: 'Select class topic',
  [SHARED_FORM_FIELD.CLASS]: 'Select class',
  [SHARED_FORM_FIELD.PHONE_NUMBER]: 'Enter phone number'
} as const
