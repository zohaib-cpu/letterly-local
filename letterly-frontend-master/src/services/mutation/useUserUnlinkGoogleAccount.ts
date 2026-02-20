import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.userUnlinkGoogleAccount>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.userUnlinkGoogleAccount>>>

export function useUserUnlinkGoogleAccount(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.USER_UNLINK_GOOGLE_ACCOUNT],
    mutationFn: async (params: Params) => api.userUnlinkGoogleAccount(...params),
    ...options
  })
}
