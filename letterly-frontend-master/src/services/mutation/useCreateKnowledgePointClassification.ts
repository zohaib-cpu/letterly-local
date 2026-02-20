import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createKnowledgePointClassification>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createKnowledgePointClassification>>
>

export function useCreateKnowledgePointClassification(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_KNOWLEDGE_POINT_CLASSIFICATION],
    mutationFn: async (params: Params) => api.createKnowledgePointClassification(...params),
    ...options
  })
}
