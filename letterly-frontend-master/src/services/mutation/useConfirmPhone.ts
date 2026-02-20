import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.confirmPhone>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.confirmPhone>>>

export function useConfirmPhone(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CONFIRM_PHONE],
    mutationFn: async (params: Params) => api.confirmPhone(...params),
    ...options
  })
}
