import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteKnowledgePointClassification>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.deleteKnowledgePointClassification>>
>

export function useDeleteKnowledgePointClassification(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_KNOWLEDGE_POINT_CLASSIFICATION],
    mutationFn: async (params: Params) => api.deleteKnowledgePointClassification(...params),
    ...options
  })
}
