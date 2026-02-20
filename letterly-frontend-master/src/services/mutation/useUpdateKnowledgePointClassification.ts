import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateKnowledgePointClassification>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateKnowledgePointClassification>>
>

export function useUpdateKnowledgePointClassification(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_KNOWLEDGE_POINT_CLASSIFICATION],
    mutationFn: async (params: Params) => api.updateKnowledgePointClassification(...params),
    ...options
  })
}
