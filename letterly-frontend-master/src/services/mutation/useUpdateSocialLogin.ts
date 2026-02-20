import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateSocialLogin>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateSocialLogin>>>

export function useUpdateSocialLogin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_SOCIAL_LOGIN],
    mutationFn: async (params: Params) => api.updateSocialLogin(...params),
    ...options
  })
}
