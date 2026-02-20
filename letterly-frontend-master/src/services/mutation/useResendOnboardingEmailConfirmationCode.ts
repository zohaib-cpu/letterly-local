import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.resendOnboardingEmailConfirmationCode>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resendOnboardingEmailConfirmationCode>>
>

export function useResendOnboardingEmailConfirmationCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESEND_ONBOARDING_EMAIL_CONFIRMATION_CODE],
    mutationFn: async (params: Params) => api.resendOnboardingEmailConfirmationCode(...params),
    ...options
  })
}
