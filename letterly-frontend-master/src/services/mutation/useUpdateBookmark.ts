import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.patchBookmark>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.patchBookmark>>>

export function useUpdateBookmark(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_BOOKMARK],
    mutationFn: async (params: Params) => api.patchBookmark(...params),
    ...options
  })
}
