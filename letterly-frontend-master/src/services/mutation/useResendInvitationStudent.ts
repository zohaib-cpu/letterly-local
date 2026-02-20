import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.resendInvitationStudent>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.resendInvitationStudent>>>

export function useResendInvitationStudent(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESEND_INVITATION_STUDENT],
    mutationFn: async (params: Params) => api.resendInvitationStudent(...params),
    ...options
  })
}
