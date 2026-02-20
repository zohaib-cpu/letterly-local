import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createOnboardingCoach>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createOnboardingCoach>>>

export function useCreateOnboardingCoach(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_COACH],
    mutationFn: async (params: Params) => api.createOnboardingCoach(...params),
    ...options
  })
}
