import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateKnowledgePoint>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateKnowledgePoint>>>

export function useUpdateKnowledgePoint(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_KNOWLEDGE_POINT],
    mutationFn: async (params: Params) => api.updateKnowledgePoint(...params),
    ...options
  })
}
