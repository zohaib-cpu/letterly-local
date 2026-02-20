import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface UseVideoCommentsParams {
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
}

export const useVideoComments = (params: UseVideoCommentsParams) => {
  const { organization } = useOrganization()
  const { classId, classTopicId, assignmentId, submissionId, studentId } = params

  return useQuery({
    queryKey: [
      'video-comments',
      classId,
      classTopicId,
      assignmentId,
      submissionId,
      studentId,
      organization
    ],
    queryFn: async () => {
      if (!submissionId) return []

      const response = await api.getVideoComments(
        submissionId,
        organization,
        classId,
        classTopicId,
        assignmentId,
        studentId
      )
      return response
    },
    enabled: !!submissionId,
    staleTime: 30000 // 30 seconds
  })
}
