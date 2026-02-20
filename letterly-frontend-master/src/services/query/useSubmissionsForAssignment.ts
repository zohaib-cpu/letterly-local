import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { SubmissionsForAssignmentModel } from 'services/models/SubmissionsForAssignmentModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useSubmissionsForAssignment: ApiQueryHook<
  typeof QUERY_KEY.SUBMISSIONS_FOR_ASSIGNMENT,
  SubmissionsForAssignmentModel
> = (queryParams, options = {}) => {
  const [assignmentId, organization, classId, classTopicId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.SUBMISSIONS_FOR_ASSIGNMENT, ...queryParams],
    queryFn: async (context) => {
      return api.getSubmissionsForAssignment(
        assignmentId,
        organization,
        classId,
        classTopicId,
        query,
        {
          ...params,
          signal: context.signal
        }
      )
    },
    select: (data) => new SubmissionsForAssignmentModel(data),
    ...options
  })
}
