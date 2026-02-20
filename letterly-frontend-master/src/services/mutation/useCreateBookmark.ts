import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createBookmark>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createBookmark>>>

export function useCreateBookmark(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_BOOKMARK],
    mutationFn: async (params: Params) => api.createBookmark(...params),
    ...options
  })
}
