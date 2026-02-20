import { useAssignmentById } from '@/services/query/useAssignmentById'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { useStudentAssignments } from '@/services/query/useStudentAssignments'

export interface UseAssignmentPageDataResult {
  assignmentDetails: any
  assignmentPending: boolean
  assignmentError: boolean
  assignmentErrorData: any
  assignment: any
  classId: number | undefined
  classTopicId: number | undefined
  syllabusData: any
  syllabusPending: boolean
  syllabusError: boolean
  allAssignments: any[]
  finalAssignment: any
  documents: any[]
  classDocuments: any[]
  classTopicDocuments: any[]
}

/**
 * Shared hook for fetching assignment page data
 * Used by all assignment type pages (Essay, Lesson, Worksheet, Recording)
 */
export const useAssignmentPageData = (assignmentId: string): UseAssignmentPageDataResult => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()

  // Fetch assignment details using useAssignmentById (same as modal - returns complete AssignmentDto)
  const {
    data: assignmentDetails,
    isPending: assignmentPending,
    isError: assignmentError,
    error: assignmentErrorData
  } = useAssignmentById([assignmentId, organization, { headers: parentHeaders }])

  const assignment = (assignmentDetails as any)?.rawData
  // Extract classId and classTopicId from AssignmentDetailsDto (now includes these fields)
  // Fallback to nested structure in case the API response structure varies
  const classId = assignment?.classId || assignment?.class?.id || assignment?.classTopic?.class?.id
  const classTopicId = assignment?.classTopicId || assignment?.classTopic?.id

  // Fetch all assignments in the lesson (for syllabus)
  const {
    data: syllabusData,
    isPending: syllabusPending,
    isError: syllabusError
  } = useStudentAssignments(
    [
      organization,
      classId || 0,
      classTopicId || 0,
      { page: 1, take: 100 },
      { headers: parentHeaders }
    ],
    {
      enabled: !!classId && !!classTopicId
    }
  )

  const allAssignments = syllabusData?.rawData?.data || []

  // Use assignment from syllabus as PRIMARY source (has complete AssignmentDto with 29 keys including assignmentStatus, assignmentType, maxRounds, createdAt)
  // The assignment from useAssignmentById only has 13 keys and is missing these fields
  // Use string comparison since IDs are strings in the syllabus
  // Also try number comparison in case of type mismatch
  const assignmentFromSyllabus = allAssignments.find(
    (a: any) => String(a.id) === String(assignmentId) || Number(a.id) === Number(assignmentId)
  ) as any

  // Determine the best assignmentStatus to use (prioritize syllabus data)
  // If assignmentStatus exists but assignmentOverallStatusType is missing, it's still valid (just incomplete)
  const bestAssignmentStatus =
    assignmentFromSyllabus?.assignmentStatus || (assignment as any)?.assignmentStatus || null

  const finalAssignment: any = assignmentFromSyllabus
    ? {
        ...assignmentFromSyllabus, // Primary: syllabus data (complete AssignmentDto with assignmentStatus, assignmentType, maxRounds, createdAt, etc.)
        ...assignment, // Secondary: assignment details (has documents, classDocuments, classTopicDocuments)
        // Preserve assignmentStatus from syllabus (it has complete status data)
        assignmentStatus: bestAssignmentStatus,
        // Preserve documents from details (they might be more complete)
        documents: (assignment as any)?.documents || assignmentFromSyllabus?.documents,
        classDocuments:
          (assignment as any)?.classDocuments || assignmentFromSyllabus?.classDocuments,
        classTopicDocuments:
          (assignment as any)?.classTopicDocuments || assignmentFromSyllabus?.classTopicDocuments
      }
    : {
        // Fallback: use assignment from details, but preserve assignmentStatus if available
        ...assignment,
        assignmentStatus: bestAssignmentStatus
      }

  const { documents, classDocuments, classTopicDocuments } =
    (assignmentDetails as any)?.rawData || {}

  return {
    assignmentDetails,
    assignmentPending,
    assignmentError,
    assignmentErrorData,
    assignment,
    classId,
    classTopicId,
    syllabusData,
    syllabusPending,
    syllabusError,
    allAssignments,
    finalAssignment,
    documents: documents || [],
    classDocuments: classDocuments || [],
    classTopicDocuments: classTopicDocuments || []
  }
}
