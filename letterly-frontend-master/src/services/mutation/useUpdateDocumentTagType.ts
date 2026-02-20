import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateDocumentTagType>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateDocumentTagType>>>

export function useUpdateDocumentTagType(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_DOCUMENT_TAG_TYPE],
    mutationFn: async (params: Params) => api.updateDocumentTagType(...params),
    ...options
  })
}
