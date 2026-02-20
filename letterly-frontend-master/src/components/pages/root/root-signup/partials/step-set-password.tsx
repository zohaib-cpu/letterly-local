import React from 'react'
import { FormText } from '../../../../common/form/components/form-text'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormUserType } from './form-user-type'
import { SharedPasswordFields } from '@/components/common/form/shared-form-fields/shared-password-fields'
import { useMultiStepForm } from '@/components/common/form/multi-step-form/multi-step-form-provider'

export const StepSetPassword = () => {
  const { additionalData } = useMultiStepForm()

  return (
    <div className="space-y-4">
      <div>
        <FormUserType />
        <h3 className="text-xl font-semibold mb-2">Set up your account</h3>
        <p className="text-gray-600 mb-6 text-sm">Last step is to properly set up your account.</p>
      </div>
      <div></div>
      <FormText
        name={FORM_FIELD.EMAIL}
        label={FORM_LABEL[FORM_FIELD.USERNAME]}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.USERNAME]}
        variant="form"
        className="w-full"
        wrapperClass="space-y-2"
        disabled={true}
      />
      <SharedPasswordFields passwordPolicy={additionalData?.passwordPolicy} />
    </div>
  )
}
