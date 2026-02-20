import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removeClassTopic>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.removeClassTopic>>>

export function useRemoveClassTopic(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_CLASS_TOPIC],
    mutationFn: async (params: Params) => api.removeClassTopic(...params),
    ...options
  })
}
