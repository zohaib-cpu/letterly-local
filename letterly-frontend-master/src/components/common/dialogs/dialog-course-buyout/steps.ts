import React from 'react'
import { DialogStep } from '../../form/dialog-form/dialog-form'
import { FormStep } from '../../form/multi-step-form/multi-step-form-provider'
import { DialogueCourseBuyout } from './dialog-course-buyout'
import { StepBillingInformation } from './partials/step-billing-information'
import { StepCourseSelection } from './partials/step-course-selection'
import { StepStripeError } from './partials/step-stripe-error'
import { StepStripeSuccess } from './partials/step-stripe-success'
import { CourseBuyoutFormData } from './types'
import { STEP_COURSE_SELECTION_SCHEMA } from '@/components/common/dialogs/dialog-course-buyout/schemas'

export const COURSE_BUYOUT_DIALOG_STEP: DialogStep[] = [
  {
    content: React.createElement(DialogueCourseBuyout)
  }
]

export const COURSE_BUYOUT_FORM_STEPS: FormStep<CourseBuyoutFormData>[] = [
  {
    component: StepCourseSelection,
    requiredFieldsInformation: false,
    validation: STEP_COURSE_SELECTION_SCHEMA,
    previousButton: {
      hidden: true
    },
    nextButton: {
      text: 'Next step',
      type: 'submit'
    }
  },
  {
    component: StepBillingInformation,
    requiredFieldsInformation: false,
    nextButton: {
      hidden: true
    },
    previousButton: {
      hidden: true
    }
  },
  {
    component: StepStripeSuccess,
    requiredFieldsInformation: false,
    previousButton: {
      hidden: true
    },
    nextButton: {
      hidden: true
    }
  },
  {
    component: StepStripeError,
    requiredFieldsInformation: false,
    previousButton: {
      hidden: true
    },
    nextButton: {
      hidden: true
    }
  }
]
