'use client'

import React from 'react'
import { catchAxiosError } from '../../../../utils/catch-axios-error'
import { MultiStepForm } from '../../form/multi-step-form/multi-step-form'
import { Spinner } from '../../spinner/spinner'
import { FORM_FIELD } from './consts'
import { useCoursesList } from './hooks/useCoursesList'
import { useIsBillingsFinalized } from './hooks/useIsBillingsFinalized'
import { useIsPromoCodeApplied } from './hooks/useIsPromoCodeApplied'
import { useSubmitCreateProcessPayment } from './hooks/useSubmitCreateProcessPayment'
import { COURSE_BUYOUT_FORM_STEPS } from './steps'

export const DialogueCourseBuyout: React.FC = () => {
  const { data: coursesData, isError, error, isPending } = useCoursesList()
  const { formStep } = useIsBillingsFinalized()
  const { promoCodeInParam } = useIsPromoCodeApplied()

  const handleSubmit = useSubmitCreateProcessPayment()

  if (isPending) {
    return (
      <div className="m-auto flex flex-row">
        Loading courses...&nbsp; <Spinner />
      </div>
    )
  }

  if (isError) {
    return catchAxiosError(error)
  }

  const defaultValues = {
    [FORM_FIELD.COURSES]: coursesData,
    [FORM_FIELD.PROMO_CODE]: promoCodeInParam ? promoCodeInParam : ''
  }

  return (
    <MultiStepForm
      defaultValues={defaultValues as any}
      onSubmit={handleSubmit}
      initialStep={formStep}
      steps={COURSE_BUYOUT_FORM_STEPS}
    />
  )
}
