import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.userLinkGoogleAccount>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.userLinkGoogleAccount>>>

export function useUserLinkGoogleAccount(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.USER_LINK_GOOGLE_ACCOUNT],
    mutationFn: async (params: Params) => api.userLinkGoogleAccount(...params),
    ...options
  })
}
