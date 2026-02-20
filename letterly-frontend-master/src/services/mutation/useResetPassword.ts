import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.resetPassword>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.resetPassword>>>

export function useResetPassword(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESET_PASSWORD],
    mutationFn: async (params: Params) => api.resetPassword(...params),
    ...options
  })
}
