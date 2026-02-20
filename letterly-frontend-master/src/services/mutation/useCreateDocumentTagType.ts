import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createDocumentTagType>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createDocumentTagType>>>

export function useCreateDocumentTagType(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_DOCUMENT_TAG_TYPE],
    mutationFn: async (params: Params) => api.createDocumentTagType(...params),
    ...options
  })
}
