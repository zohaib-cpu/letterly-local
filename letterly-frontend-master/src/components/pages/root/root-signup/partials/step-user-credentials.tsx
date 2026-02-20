'use client'

import React from 'react'
import { FormText } from '../../../../common/form/components/form-text'
import { useMultiStepForm } from '../../../../common/form/multi-step-form/multi-step-form-provider'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FieldTermsOfUse } from './field-terms-of-use'
import { FieldUserQuestions } from './field-user-questions'
import { FormUserType } from './form-user-type'
import { SharedSmsNotificationAgreementField } from '@/components/common/form/shared-form-fields/shared-sms-notification-agreement-field'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import { FieldTimezonesSelector } from '@/components/pages/root/root-signup/partials/field-timezones-selector'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'

export const StepUserCredentials = () => {
  const { additionalData } = useMultiStepForm()

  const userType = additionalData?.type

  return (
    <div className="space-y-4">
      <div>
        <FormUserType />
        <h3 className="text-xl font-semibold mb-2">Profile info</h3>
        <p className="text-gray-600 mb-6 text-sm">
          Fill in the data for profile. It will take a couple of minutes.
        </p>
      </div>
      <FormText
        name={FORM_FIELD.FIRST_NAME}
        label={FORM_LABEL[FORM_FIELD.FIRST_NAME]}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.FIRST_NAME]}
        type="text"
        required
        variant="form"
        className="w-full"
        wrapperClass="space-y-2"
      />
      <FormText
        name={FORM_FIELD.MIDDLE_NAME}
        label={FORM_LABEL[FORM_FIELD.MIDDLE_NAME]}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.MIDDLE_NAME]}
        type="text"
        variant="form"
        className="w-full"
        wrapperClass="space-y-2"
      />
      <FormText
        name={FORM_FIELD.LAST_NAME}
        label={FORM_LABEL[FORM_FIELD.LAST_NAME]}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.LAST_NAME]}
        type="text"
        required
        variant="form"
        className="w-full"
        wrapperClass="space-y-2"
      />
      <FormText
        name={FORM_FIELD.SUFFIX}
        label={FORM_LABEL[FORM_FIELD.SUFFIX]}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.SUFFIX]}
        type="text"
        variant="form"
        className="w-full"
        wrapperClass="space-y-2"
      />
      {userType === 'STUDENT' && (
        <FormDatePicker
          name={FORM_FIELD.BIRTH_DATE}
          label={FORM_LABEL[FORM_FIELD.BIRTH_DATE]}
          showSelectors
          required
          maxDate={new Date()}
          toYear={new Date().getFullYear()}
        />
      )}
      {(userType === 'PARENT' || userType === 'STUDENT') && (
        <FieldUserQuestions userType={userType} />
      )}
      {userType === 'STUDENT' && <FieldTimezonesSelector />}
      <FormText
        name={FORM_FIELD.EMAIL}
        label={FORM_LABEL[FORM_FIELD.EMAIL]}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.EMAIL]}
        type="email"
        required
        variant="form"
        className="w-full"
        wrapperClass="space-y-2"
      />
      <FormPhoneNumber
        name={SHARED_FORM_FIELD.PHONE_NUMBER}
        placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.PHONE_NUMBER]}
        label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.PHONE_NUMBER]}
        wrapperClass="w-full"
      />
      <FieldTermsOfUse />
      <SharedSmsNotificationAgreementField />
    </div>
  )
}
