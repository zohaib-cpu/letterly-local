import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteBookmark>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteBookmark>>>

export function useDeleteBookmark(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_BOOKMARK],
    mutationFn: async (params: Params) => api.deleteBookmark(...params),
    ...options
  })
}
