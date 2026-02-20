import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface UseStudentVideoCommentsParams {
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
}

export const useStudentVideoComments = (params: UseStudentVideoCommentsParams) => {
  const { organization } = useOrganization()
  const { classId, classTopicId, assignmentId, submissionId, studentId } = params

  return useQuery({
    queryKey: [
      'student-video-comments',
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
        submissionId.toString(),
        organization,
        classId,
        classTopicId,
        assignmentId,
        studentId
      )
      return response
    },
    enabled: !!submissionId,
    staleTime: 0 // Always refetch when invalidated
  })
}
