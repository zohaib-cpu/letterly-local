import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createOnboardingAdmin>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createOnboardingAdmin>>>

export function useCreateOnboardingAdmin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ADMIN],
    mutationFn: async (params: Params) => api.createOnboardingAdmin(...params),
    ...options
  })
}
