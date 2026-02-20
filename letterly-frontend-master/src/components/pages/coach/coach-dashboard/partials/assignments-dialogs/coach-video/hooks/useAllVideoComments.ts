import { useQueries } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'
import { SubmissionDto } from '@/services/LetterlyApi'

interface UseAllVideoCommentsParams {
  classId: number
  classTopicId: number
  assignmentId: number
  studentId: number
  submissions: SubmissionDto[]
}

export const useAllVideoComments = (params: UseAllVideoCommentsParams) => {
  const { organization } = useOrganization()
  const { classId, classTopicId, assignmentId, studentId, submissions } = params

  // Get all draft submissions (these are the ones that have videos and comments)
  const draftSubmissions = (submissions || []).filter((submission) => {
    if (!submission || !submission.id) return false
    const submissionType = submission.submissionType as any
    const usageType = submissionType?.submissionTypeUsageType?.submissionTypeUsageName
    return usageType === 'DRAFT'
  })

  // Log for debugging
  if (draftSubmissions.length === 0 && submissions.length > 0) {
    console.warn('[useAllVideoComments] No DRAFT submissions found in submissions array:', {
      totalSubmissions: submissions.length,
      submissionTypes: submissions.map((s: any) => ({
        id: s.id,
        usageType: s.submissionType?.submissionTypeUsageType?.submissionTypeUsageName,
        round: s.submissionType?.round
      }))
    })
  }

  // Create queries for each submission
  const queries = useQueries({
    queries: draftSubmissions.map((submission) => ({
      queryKey: [
        'video-comments',
        classId,
        classTopicId,
        assignmentId,
        submission.id,
        studentId,
        organization
      ],
      queryFn: async () => {
        if (!submission.id) {
          console.warn('[useAllVideoComments] Submission has no ID:', submission)
          return {
            submissionId: submission.id,
            submission: submission,
            comments: []
          }
        }

        try {
          const response = await api.getVideoComments(
            submission.id.toString(),
            organization,
            classId,
            classTopicId,
            assignmentId,
            studentId
          )

          const comments = Array.isArray(response) ? response : []

          if (comments.length > 0) {
            console.log(
              `[useAllVideoComments] Loaded ${comments.length} comments for submission ${submission.id}`
            )
          }

          return {
            submissionId: submission.id,
            submission: submission,
            comments: comments
          }
        } catch (error: any) {
          // If the error is "No video found", that's expected for some submissions
          // Only log other errors
          if (error?.message && !error.message.includes('No video found')) {
            console.error(
              `[useAllVideoComments] Failed to load comments for submission ${submission.id}:`,
              error
            )
          }
          return {
            submissionId: submission.id,
            submission: submission,
            comments: []
          }
        }
      },
      enabled:
        !!submission.id &&
        !!classId &&
        !!classTopicId &&
        !!assignmentId &&
        !!studentId &&
        !!organization,
      staleTime: 30000 // 30 seconds
    }))
  })

  // Combine all comments with submission info
  const allComments = queries
    .map((query) => {
      if (!query.data) return []
      if (!query.data.comments || !Array.isArray(query.data.comments)) return []
      if (!query.data.submission) return []

      return query.data.comments.map((comment: any) => ({
        ...comment,
        submissionId: query.data.submissionId,
        submission: query.data.submission,
        round: (query.data.submission?.submissionType as any)?.round || 1
      }))
    })
    .flat()

  const isLoading = queries.some((query) => query.isPending)
  const isError = queries.some((query) => query.isError)
  const errors = queries
    .filter((query) => query.isError)
    .map((query) => query.error)
    .filter(Boolean)

  const refetch = () => {
    queries.forEach((query) => query.refetch())
  }

  return {
    data: allComments,
    isLoading,
    isError,
    errors,
    refetch
  }
}
