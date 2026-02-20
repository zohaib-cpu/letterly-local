import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateClassTopic>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateClassTopic>>>

export function useUpdateClassTopic(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_CLASS_TOPIC],
    mutationFn: async (params: Params) => api.updateClassTopic(...params),
    ...options
  })
}
