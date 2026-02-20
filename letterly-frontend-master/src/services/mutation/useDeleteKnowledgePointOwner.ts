import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteKnowledgePointOwner>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.deleteKnowledgePointOwner>>
>

export function useDeleteKnowledgePointOwner(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_KNOWLEDGE_POINT_OWNER],
    mutationFn: async (params: Params) => api.deleteKnowledgePointOwner(...params),
    ...options
  })
}
