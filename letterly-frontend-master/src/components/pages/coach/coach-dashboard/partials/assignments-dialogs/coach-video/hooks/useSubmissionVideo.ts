import { useQuery } from '@tanstack/react-query'
// import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface UseSubmissionVideoParams {
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
}

export const useSubmissionVideo = (params: UseSubmissionVideoParams) => {
  const { organization } = useOrganization()
  const { classId, classTopicId, assignmentId, submissionId, studentId } = params

  return useQuery({
    queryKey: [
      'submission-video',
      classId,
      classTopicId,
      assignmentId,
      submissionId,
      studentId,
      organization
    ],
    queryFn: async () => {
      if (!submissionId) return null

      // Create custom API call since the generated client has wrong signature
      const url = `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video?studentId=${studentId}`

      const response = await fetch(url)

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(
          `Failed to fetch video: ${response.status} ${response.statusText} - ${errorText}`
        )
      }

      return response.json()
    },
    enabled: !!submissionId,
    staleTime: 30000 // 30 seconds
  })
}
