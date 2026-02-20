'use client'

import React from 'react'
import { USER_TYPE } from '../../../../data/user-type'
import { usePasswordPolicy } from '../../../../services/query/usePasswordPolicy'
import { catchAxiosError } from '../../../../utils/catch-axios-error'
import { MultiStepForm } from '../../../common/form/multi-step-form/multi-step-form'
import { ViewLoadingSelect } from '../../../common/view-loading/view-loading-select'
import { Card } from '../../../ui/card'
import { FORM_FIELD } from './consts'
import { FormHeader } from '../common/form-header'
import { useSubmitCreateUser } from './hooks/useSubmitCreateUser'
import { SIGNUP_STEPS } from './steps'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const RootSignup: React.FC<{ userType: USER_TYPE }> = (props) => {
  const { userType } = props
  const { data, isPending, isError, error } = usePasswordPolicy([])

  const defaultValues = {
    [FORM_FIELD.FIRST_NAME]: '',
    [FORM_FIELD.LAST_NAME]: '',
    [FORM_FIELD.MIDDLE_NAME]: '',
    [FORM_FIELD.TERMS_ACCEPTED]: false,
    [FORM_FIELD.EMAIL]: '',
    [FORM_FIELD.SUFFIX]: '',
    [SHARED_FORM_FIELD.SMS_NOTIFICATION_AGREEMENT]: false,
    [SHARED_FORM_FIELD.NEW_PASSWORD]: '',
    [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: '',
    [SHARED_FORM_FIELD.PHONE_NUMBER]: ''
  }

  const handleSubmit = useSubmitCreateUser(userType)

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center w-full py-6">
        <Card className="w-full max-w-[550px] p-6">
          <div className="mx-auto p-3">
            <FormHeader />
            <ViewLoadingSelect />
          </div>
        </Card>
      </div>
    )
  }

  if (isError) {
    return catchAxiosError(error)
  }

  return (
    <div className="min-h-screen flex items-center justify-center w-full py-6">
      <Card className="w-full max-w-[550px] p-6">
        <div className="mx-auto p-3">
          <MultiStepForm
            defaultValues={defaultValues as any}
            onSubmit={handleSubmit}
            steps={SIGNUP_STEPS(userType)}
            context={{ passwordPolicy: data.userTypePasswordPolicy(userType), userType: userType }}
            header={<FormHeader />}
            additionalData={{
              type: userType,
              passwordPolicy: data.userTypePasswordPolicy(userType)
            }}
          />
        </div>
      </Card>
    </div>
  )
}
