import { StepVerification } from './partials/step-verification'

export enum FORM_STEPS {
  STEP_VERIFICATION
}

export const CONFIRM_ACCOUNT_STEPS = [
  {
    component: StepVerification,
    stepName: FORM_STEPS.STEP_VERIFICATION,
    nextButton: {
      hidden: true
    },
    previousButton: {
      hidden: true
    },
    requiredFieldsInformation: false
  }
]
