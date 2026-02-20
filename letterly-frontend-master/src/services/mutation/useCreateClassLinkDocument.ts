import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createClassesLinkDocuments>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createClassesLinkDocuments>>
>

export function useCreateClassLinkDocument(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_CLASS_LINK_DOCUMENT],
    mutationFn: async (params: Params) => api.createClassesLinkDocuments(...params),
    ...options
  })
}
