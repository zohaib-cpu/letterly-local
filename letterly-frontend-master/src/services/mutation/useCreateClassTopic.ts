import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createClassTopic>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createClassTopic>>>

export function useCreateClassTopic(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_CLASS_TOPIC],
    mutationFn: async (params: Params) => api.createClassTopic(...params),
    ...options
  })
}
