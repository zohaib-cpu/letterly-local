import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createKnowledgePointOwner>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createKnowledgePointOwner>>
>

export function useCreateKnowledgePointOwner(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_KNOWLEDGE_POINT_OWNER],
    mutationFn: async (params: Params) => api.createKnowledgePointOwner(...params),
    ...options
  })
}
