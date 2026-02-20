import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.confirmResetPassword>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.confirmResetPassword>>>

export function useConfirmResetPassword(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CONFIRM_RESET_PASSWORD],
    mutationFn: async (params: Params) => api.confirmResetPassword(...params),
    ...options
  })
}
