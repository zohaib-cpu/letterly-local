import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.multiPartAbort>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.multiPartAbort>>>

export function useCreateMultiPartAbort(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_MULTIPART_ABORT],
    mutationFn: async (params: Params) => api.multiPartAbort(...params),
    ...options
  })
}
