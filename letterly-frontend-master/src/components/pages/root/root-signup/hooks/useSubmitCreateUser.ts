import { isNil } from 'lodash'
import { useToasts } from '../../../../../context/toast-provider'
import { API_USER_TYPE, USER_TYPE } from '../../../../../data/user-type'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useCreateOnboardingParent } from '../../../../../services/mutation/useCreateOnboardingParent'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'
import { StepSubmitHandler } from '../../../../common/form/multi-step-form/multi-step-form-provider'
import { SignUpFormData } from '../types'
import { formatSignUpAnswers } from '../utils'
import { useCreateOnboardingStudent } from '@/services/mutation/useCreateOnboardingStudent'
import { signIn } from 'next-auth/react'
import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import { useCreateOnboardingCoach } from '@/services/mutation/useCreateOnboardingCoach'
import { format } from 'date-fns'
import { useCreateOnboardingAdmin } from '@/services/mutation/useCreateOnboardingAdmin'

export const useSubmitCreateUser = (userType: USER_TYPE) => {
  const { organization } = useOrganization()
  const { addErrorToast } = useToasts()
  const createCoachMutation = useCreateOnboardingCoach()
  const createParentMutation = useCreateOnboardingParent()
  const createStudentMutation = useCreateOnboardingStudent()
  const createAdminMutation = useCreateOnboardingAdmin()

  const userTypeKey = Object.keys(API_USER_TYPE).find(
    (key) =>
      API_USER_TYPE[key as keyof typeof API_USER_TYPE] === (userType as unknown as API_USER_TYPE)
  )

  const handleSubmit: StepSubmitHandler<SignUpFormData> = async (formData) => {
    try {
      const userData = {
        email: formData.email,
        firstName: formData.first_name,
        lastName: formData.last_name,
        middleName: formData.middle_name,
        phone: formData.phone_number === '' ? undefined : formData.phone_number,
        suffix: formData.suffix,
        termsAccepted: formData.terms_accepted,
        smsAccepted: formData.sms_notification_agreement
      }

      const userDataWithPassword = {
        ...userData,
        confirmPassword: formData.confirm_password,
        password: formData.new_password
      }

      let createUserData

      if (userType === 'COACH') {
        createUserData = await createCoachMutation.mutateAsync(
          [organization, userDataWithPassword],
          {}
        )
      }

      if (userType === 'ADMIN') {
        createUserData = await createAdminMutation.mutateAsync([organization, userData], {})
      }

      if (userType === 'PARENT') {
        const userAnswers = formatSignUpAnswers(formData.question)
        createUserData = await createParentMutation.mutateAsync(
          [organization, { ...userDataWithPassword, userAnswers }],
          {}
        )
      }

      if (userType === 'STUDENT') {
        const userAnswers = formatSignUpAnswers(formData.question)

        createUserData = await createStudentMutation.mutateAsync([
          organization,
          {
            ...userDataWithPassword,
            userAnswers,
            dateOfBirth: format(formData.birth_date as string, 'yyyy-MM-dd'),
            timezone: formData.timezones.id
          }
        ])
      }

      if (isNil(createUserData)) {
        throw new Error('User does not exist')
      }

      if (userType !== 'ADMIN') {
        await signIn('credentials', {
          email: userData.email,
          password: userDataWithPassword.password,
          organization: organization,
          callbackUrl:
            userType === 'PARENT'
              ? `/${organization}${Routes.PARENT_PROFILE}?${URL_PARAMS.ACTIVE_TAB}=students&${URL_PARAMS.DIALOG}=true`
              : `/${organization}${Routes.CONFIRM_ACCOUNT}?${URL_PARAMS.USER_TYPE}=${userTypeKey}`,
          redirect: true
        })
      }
    } catch (error) {
      addErrorToast(catchAxiosError(error))
      throw error
    }
  }

  return handleSubmit
}
