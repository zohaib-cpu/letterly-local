import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.resendEmailConfirmationCode>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resendEmailConfirmationCode>>
>

export function useResendEmailConfirmationCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESEND_EMAIL_CONFIRMATION_CODE],
    mutationFn: async (params: Params) => api.resendEmailConfirmationCode(...params),
    ...options
  })
}
