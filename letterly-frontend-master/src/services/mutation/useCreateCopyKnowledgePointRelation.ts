import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createCopyKnowledgePointRelation>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createCopyKnowledgePointRelation>>
>

export function useCreateCopyKnowledgePointRelation(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_COPY_KNOWLEDGE_POINT_RELATION],
    mutationFn: async (params: Params) => api.createCopyKnowledgePointRelation(...params),
    ...options
  })
}
