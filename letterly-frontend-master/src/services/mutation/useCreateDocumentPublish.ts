import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createDocumentPublish>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createDocumentPublish>>>

export function useCreateDocumentPublish(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_DOCUMENT_PUBLISH],
    mutationFn: async (params: Params) => api.createDocumentPublish(...params),
    ...options
  })
}
