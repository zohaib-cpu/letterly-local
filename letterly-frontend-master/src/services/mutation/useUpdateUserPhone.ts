import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateUserPhoneNumber>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateUserPhoneNumber>>>

export function useUpdateUserPhone(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_USER_PHONE_NUMBER],
    mutationFn: async (params: Params) => api.updateUserPhoneNumber(...params),
    ...options
  })
}
