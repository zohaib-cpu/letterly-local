import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.confirmEmail>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.confirmEmail>>>

export function useConfirmEmail(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CONFIRM_EMAIL],
    mutationFn: async (params: Params) => api.confirmEmail(...params),
    ...options
  })
}
