import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.resendOnboardingPhoneConfirmationCode>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resendOnboardingPhoneConfirmationCode>>
>

export function useResendOnboardingPhoneConfirmationCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESEND_ONBOARDING_PHONE_CONFIRMATION_CODE],
    mutationFn: async (params: Params) => api.resendOnboardingPhoneConfirmationCode(...params),
    ...options
  })
}
