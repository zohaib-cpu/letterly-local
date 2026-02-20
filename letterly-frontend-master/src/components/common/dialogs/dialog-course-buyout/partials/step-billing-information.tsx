import Link from 'next/link'
import React from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { Button } from '../../../../ui/button'
import { Separator } from '../../../../ui/separator'
import { useMultiStepForm } from '../../../form/multi-step-form/multi-step-form-provider'
import { FORM_FIELD } from '../consts'
import { CourseBuyoutFormData } from '../types'
import { OrderItem } from './order-item'

export const StepBillingInformation: React.FC = () => {
  const { control } = useFormContext<CourseBuyoutFormData>()
  const { handlePrevious } = useMultiStepForm()
  const totalCostWatch = useWatch({
    control,
    name: FORM_FIELD.TOTAL_COST
  })

  const coursesWatch = useWatch({
    control,
    name: FORM_FIELD.COURSES
  })

  const stripeLinkWatch = useWatch({
    control,
    name: FORM_FIELD.STRIPE_LINK
  })

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {coursesWatch.map((course) => (
          <OrderItem key={course.id} course={course} level={0} />
        ))}
      </div>
      <Separator />
      <div className="flex justify-between items-center text-red-500">
        <span className="text-lg font-medium text-others-red">Order total:</span>
        <span className="text-lg font-bold text-others-red">${totalCostWatch}</span>
      </div>
      <div className="flex justify-between">
        <Button onClick={handlePrevious}>Back</Button>
        <Button>
          <Link href={stripeLinkWatch}>Pay now</Link>
        </Button>
      </div>
    </div>
  )
}
