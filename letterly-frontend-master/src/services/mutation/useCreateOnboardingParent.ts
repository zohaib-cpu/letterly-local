import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createOnboardingParent>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createOnboardingParent>>>

export function useCreateOnboardingParent(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_PARENT],
    mutationFn: async (params: Params) => api.createOnboardingParent(...params),
    ...options
  })
}
