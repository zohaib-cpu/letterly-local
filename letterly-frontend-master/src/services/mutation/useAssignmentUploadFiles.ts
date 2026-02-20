import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.assignmentUploadFiles>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.assignmentUploadFiles>>>

export function useAssignmentUploadFiles(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.ASSIGNMENT_UPLOAD_FILES],
    mutationFn: async (params: Params) => api.assignmentUploadFiles(...params),
    ...options
  })
}
