import { FormStep } from '../../../common/form/multi-step-form/multi-step-form-provider'
import { StepSetPassword } from './partials/step-set-password'
import { StepUserCredentials } from './partials/step-user-credentials'
import { STEP_SET_PASSWORD, STEP_USER_CREDENTIALS } from './schemas'
import { SignUpFormData } from './types'
import { StepAdminInformation } from '@/components/pages/root/root-signup/partials/step-admin-information'
import { USER_TYPE } from '@/data/user-type'

export enum FORM_STEPS {
  STEP_USER_CREDENTIALS,
  STEP_SET_PASSWORD,
  STEP_ADMIN_INFORMATION
}

export const SIGNUP_STEPS = (userType: USER_TYPE): FormStep<SignUpFormData>[] => [
  {
    component: StepUserCredentials,
    validation: STEP_USER_CREDENTIALS,
    stepName: FORM_STEPS.STEP_USER_CREDENTIALS,
    previousButton: {
      hidden: true
    },
    nextButton: {
      type: userType === 'ADMIN' ? 'submit' : 'button',
      text: userType === 'ADMIN' ? 'Create account' : 'Next step'
    },
    backToLoginButton: true
  },
  ...(userType === 'ADMIN'
    ? [
        {
          component: StepAdminInformation,
          stepName: FORM_STEPS.STEP_ADMIN_INFORMATION,
          nextButton: {
            hidden: true
          },
          previousButton: {
            hidden: true
          },
          requiredFieldsInformation: false,
          backToLoginButton: true
        }
      ]
    : [
        {
          component: StepSetPassword,
          validation: STEP_SET_PASSWORD,
          stepName: FORM_STEPS.STEP_SET_PASSWORD,
          nextButton: {
            type: 'submit' as const,
            text: 'Create Account' as const
          },
          backToLoginButton: true
        }
      ])
]
