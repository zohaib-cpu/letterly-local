import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.multiPartInitiate>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.multiPartInitiate>>>

export function useCreateMultiPartInitiate(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_MULTIPART_INITIATE],
    mutationFn: async (params: Params) => api.multiPartInitiate(...params),
    ...options
  })
}
