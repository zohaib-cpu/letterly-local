import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateUserGuardian>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateUserGuardian>>>

export function useUpdateUserGuardian(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_USER_GUARDIAN],
    mutationFn: async (params: Params) => api.updateUserGuardian(...params),
    ...options
  })
}
