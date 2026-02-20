import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.postReorderBookmark>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.postReorderBookmark>>>

export function useReorderBookmark(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REORDER_BOOKMARK],
    mutationFn: async (params: Params) => api.postReorderBookmark(...params),
    ...options
  })
}
