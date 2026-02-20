import { FORM_FIELD } from './consts'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'
import { Option } from '@/components/common/form/components/form-select'

export interface QuestionAnswer {
  answer?: string | (string | Option)[] | null
}

export interface SignUpFormData {
  [FORM_FIELD.FIRST_NAME]: string
  [FORM_FIELD.MIDDLE_NAME]: string
  [FORM_FIELD.LAST_NAME]: string
  [FORM_FIELD.SUFFIX]: string
  [FORM_FIELD.TERMS_ACCEPTED]: boolean
  [FORM_FIELD.EMAIL]: string
  [SHARED_FORM_FIELD.PHONE_NUMBER]: string
  [SHARED_FORM_FIELD.NEW_PASSWORD]: string
  [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: string
  [SHARED_FORM_FIELD.SMS_NOTIFICATION_AGREEMENT]?: boolean
  [FORM_FIELD.TIMEZONES]: Option<string>
  [FORM_FIELD.USER_EMAIL_VERIFIED]?: boolean
  [FORM_FIELD.USER_PHONE_VERIFIED]?: boolean
  [FORM_FIELD.QUESTION]?: (QuestionAnswer | null)[]
  [FORM_FIELD.BIRTH_DATE]?: string
}
