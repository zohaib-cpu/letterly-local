import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.setUserAvatar>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.setUserAvatar>>>

export function useSetUserAvatar(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.SET_USER_AVATAR],
    mutationFn: async (params: Params) => api.setUserAvatar(...params),
    ...options
  })
}
