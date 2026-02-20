import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.multiPartComplete>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.multiPartComplete>>>

export function useCreateMultiPartComplete(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_MULTIPART_COMPLETE],
    mutationFn: async (params: Params) => api.multiPartComplete(...params),
    ...options
  })
}
