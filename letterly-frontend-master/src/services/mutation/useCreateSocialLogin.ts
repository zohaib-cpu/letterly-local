import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createSocialLogin>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createSocialLogin>>>

export function useCreateSocialLogin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_SOCIAL_LOGIN],
    mutationFn: async (params: Params) => api.createSocialLogin(...params),
    ...options
  })
}
