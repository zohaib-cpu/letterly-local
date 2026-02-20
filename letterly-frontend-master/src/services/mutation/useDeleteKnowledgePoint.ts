import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteKnowledgePoint>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteKnowledgePoint>>>

export function useDeleteKnowledgePoint(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_KNOWLEDGE_POINT],
    mutationFn: async (params: Params) => api.deleteKnowledgePoint(...params),
    ...options
  })
}
