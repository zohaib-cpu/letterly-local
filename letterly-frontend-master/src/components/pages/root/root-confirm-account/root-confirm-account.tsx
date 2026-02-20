'use client'

import { useSearchParams } from 'next/navigation'
import React from 'react'
import { URL_PARAMS } from '../../../../data/url-params'
import { MultiStepForm } from '../../../common/form/multi-step-form/multi-step-form'
import { Card } from '../../../ui/card'
import { FormHeader } from '../common/form-header'
import { CONFIRM_ACCOUNT_STEPS } from './steps'
import { getUserTypeValue } from '@/utils/get-user-type-value'

export const RootConfirmAccount: React.FC = () => {
  const searchParams = useSearchParams()
  const userTypeParam = searchParams.get(URL_PARAMS.USER_TYPE)

  const userTypeValue = getUserTypeValue(userTypeParam ?? '')

  return (
    <div className="min-h-screen flex items-center justify-center w-full py-6">
      <Card className="w-full max-w-[550px] p-6">
        <div className="mx-auto p-3">
          <MultiStepForm
            onSubmit={() => undefined}
            steps={CONFIRM_ACCOUNT_STEPS}
            header={<FormHeader />}
            defaultValues={{}}
            additionalData={{
              type: userTypeValue
            }}
          />
        </div>
      </Card>
    </div>
  )
}
