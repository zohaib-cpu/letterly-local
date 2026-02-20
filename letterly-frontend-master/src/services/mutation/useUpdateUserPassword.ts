import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateUserPassword>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateUserPassword>>>

export function useUpdateUserPassword(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_USER_PASSWORD],
    mutationFn: async (params: Params) => api.updateUserPassword(...params),
    ...options
  })
}
