import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createOnboardingStudent>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createOnboardingStudent>>>

export function useCreateOnboardingStudent(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_STUDENT],
    mutationFn: async (params: Params) => api.createOnboardingStudent(...params),
    ...options
  })
}
