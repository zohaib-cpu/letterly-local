import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removeDocumentTagType>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.removeDocumentTagType>>>

export function useRemoveDocumentTagType(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_DOCUMENT_TAG_TYPE],
    mutationFn: async (params: Params) => api.removeDocumentTagType(...params),
    ...options
  })
}
