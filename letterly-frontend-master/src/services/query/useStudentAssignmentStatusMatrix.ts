import { useQuery } from '@tanstack/react-query'
import { QUERY_KEY } from '../../data/tanstack-key'

// Types for the new API endpoint
export interface StudentAssignmentStatusMatrixRequestDto {
  studentIds: number[]
  assignmentIds?: number[]
}

export interface StudentAssignmentStatusDto {
  studentId: number
  assignmentId: number
  status: string
  hasSubmission: boolean
  feedbackComplete: boolean
  latestSubmissionAt?: string
  submissionCount: number
}

export interface StudentAssignmentStatusMatrixResponseDto {
  students: Array<{
    id: number
    firstName: string
    lastName: string
    email: string
    coachName?: string
  }>
  assignments: Array<{
    id: number
    assignmentName: string
    assignmentType?: {
      assignmentType?: string
      code?: string
    }
  }>
  statusMatrix: StudentAssignmentStatusDto[]
}

// Custom API call function
const fetchStudentAssignmentStatusMatrix = async (
  organization: string,
  classId: number,
  classTopicId: number,
  requestData: StudentAssignmentStatusMatrixRequestDto,
  signal?: AbortSignal
): Promise<StudentAssignmentStatusMatrixResponseDto> => {
  const response = await fetch(
    `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/submissions/status-matrix`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestData),
      signal
    }
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch student assignment status matrix: ${response.statusText}`)
  }

  return response.json()
}

export const useStudentAssignmentStatusMatrix = (
  queryParams: [string, number, number, StudentAssignmentStatusMatrixRequestDto],
  options: any = {}
): {
  data: StudentAssignmentStatusMatrixResponseDto | undefined
  error: any
  isError: boolean
  isPending: boolean
} => {
  const [organization, classId, classTopicId, requestData] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_ASSIGNMENT_STATUS_MATRIX, ...queryParams],
    queryFn: async (context) => {
      return fetchStudentAssignmentStatusMatrix(
        organization,
        classId,
        classTopicId,
        requestData,
        context.signal
      )
    },
    enabled: !!organization && !!classId && !!classTopicId && !!requestData?.studentIds?.length,
    ...options
  })
}
