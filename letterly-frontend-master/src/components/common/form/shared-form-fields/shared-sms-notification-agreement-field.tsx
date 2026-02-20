import React from 'react'
import { useFormContext } from 'react-hook-form'
import ErrorMessage from '../components/error-message'
import { FormCheckbox } from '../components/form-checkbox'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const SharedSmsNotificationAgreementField = () => {
  const {
    formState: { errors },
    watch
  } = useFormContext()

  const phoneNumber = watch(SHARED_FORM_FIELD.PHONE_NUMBER)

  return (
    <div className="flex flex-row items-center gap-x-2">
      <FormCheckbox
        name={SHARED_FORM_FIELD.SMS_NOTIFICATION_AGREEMENT}
        wrapperClass="flex items-center gap-2 flex-row-reverse justify-end items-center w-full"
        displayError={false}
        label={<div>I agree to receive SMS notifications from Letterly {phoneNumber && '*'}</div>}
      />
      {errors.sms_notification_agreement && (
        <ErrorMessage className="w-full">
          {errors.sms_notification_agreement?.message as string}
        </ErrorMessage>
      )}
    </div>
  )
}
