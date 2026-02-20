import * as yup from 'yup'
import { FORM_FIELD } from './consts'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'
import { createPasswordSchema, phoneNumberSchema } from '@/utils/validation/yup-schemas'
import { differenceInYears } from 'date-fns'

export const STEP_USER_CREDENTIALS = yup.object().shape({
  [FORM_FIELD.FIRST_NAME]: yup.string().required('First name is required'),
  [FORM_FIELD.MIDDLE_NAME]: yup.string(),
  [FORM_FIELD.LAST_NAME]: yup.string().required('Last name is required'),
  [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
  [FORM_FIELD.BIRTH_DATE]: yup.string().test({
    name: 'conditionallyRequired',
    test: function (value, context) {
      const { userType } = context.options.context || {}

      if (userType === 'STUDENT' && !value) {
        return this.createError({
          message: 'Birth date is required',
          path: FORM_FIELD.BIRTH_DATE
        })
      }

      if (userType === 'STUDENT' && value) {
        const birthDate = new Date(value)
        const today = new Date()

        const age = differenceInYears(today, birthDate)

        if (age < 13) {
          return this.createError({
            message:
              "To protect young users' privacy, accounts require users to be 13 years or older. For students under 13, a parent or guardian must create an account and send them an invitation.",
            path: FORM_FIELD.BIRTH_DATE
          })
        }
      }

      return true
    }
  }),
  [FORM_FIELD.TIMEZONES]: yup.object().when('$userType', {
    is: 'STUDENT',
    then: (schema) => schema.required('Timezone is required'),
    otherwise: (schema) => schema
  }),
  [FORM_FIELD.EMAIL]: yup
    .string()
    .email('Invalid email address format')
    .required('Email address is required'),
  [FORM_FIELD.TERMS_ACCEPTED]: yup.boolean().oneOf([true], 'You must accept the terms of use'),
  [SHARED_FORM_FIELD.SMS_NOTIFICATION_AGREEMENT]: yup
    .boolean()
    .when(SHARED_FORM_FIELD.PHONE_NUMBER, {
      is: (phoneNumber: string) => phoneNumber && phoneNumber.trim() !== '',
      then: (schema) => schema.oneOf([true], 'You must accept the sms notifications'),
      otherwise: (schema) => schema.oneOf([true, false])
    })
})

export const STEP_SET_PASSWORD = yup.object().shape({
  [SHARED_FORM_FIELD.NEW_PASSWORD]: createPasswordSchema(undefined, true),
  [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: createPasswordSchema(SHARED_FORM_FIELD.NEW_PASSWORD, true)
})
