import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateUserEmail>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateUserEmail>>>

export function useUpdateUserEmail(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_USER_EMAIL],
    mutationFn: async (params: Params) => api.updateUserEmail(...params),
    ...options
  })
}
