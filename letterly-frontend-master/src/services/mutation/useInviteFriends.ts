import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.postInviteFriends>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.postInviteFriends>>>

export function useInviteFriends(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.INVITE_FRIENDS],
    mutationFn: async (params: Params) => api.postInviteFriends(...params),
    ...options
  })
}
