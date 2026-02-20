import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.resendPhoneConfirmationCode>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resendPhoneConfirmationCode>>
>

export function useResendPhoneConfirmationCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESEND_PHONE_CONFIRMATION_CODE],
    mutationFn: async (params: Params) => api.resendPhoneConfirmationCode(...params),
    ...options
  })
}
