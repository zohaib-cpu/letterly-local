import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { ArrowRight, Flag } from 'lucide-react'
import { AdminAssignmentOverviewModal } from '@/components/common/admin-assignment-overview-modal'
import { EffectiveCoach } from './effective-coach'
import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { StudentResetButton } from './student-reset-button'
import { useStudentId } from '@/hooks/useStudentId'

// Note: In this admin student-specific view, always show the admin overview modal (student context)

// Student-context view: always use AdminAssignmentOverviewModal and pass studentId
const StudentAssignmentModalButton: React.FC<{
  data: AssignmentDto
  triggerButton: React.ReactNode
  studentId?: string | number
}> = ({ data, triggerButton, studentId }) => {
  const { studentId: hookStudentId } = useStudentId()
  const effectiveStudentId = studentId ?? hookStudentId
  return (
    <AdminAssignmentOverviewModal data={data} studentId={effectiveStudentId}>
      <span className="inline-flex items-center gap-1">{triggerButton}</span>
    </AdminAssignmentOverviewModal>
  )
}

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    id: 'flag',
    cell: ({ row }) => {
      const isPlagiarized = row.original?.assignmentStatus?.latestSubmission?.plagiarized ?? false

      return <>{isPlagiarized && <Flag className="fill-others-red stroke-others-red" />}</>
    },
    header: ''
  },
  {
    header: 'Assignment Name',
    accessorKey: 'assignmentName',
    cell: ({ row }) => {
      const { latestSubmission, latestFeedback } = row.original.assignmentStatus || {}
      const type = row.original.assignmentType.assignmentType
      const roundSubmission = (latestSubmission as any)?.submissionType?.round
      const roundFeedback = (latestFeedback as any)?.submissionType?.round

      const round = Math.max(roundSubmission ?? 1, roundFeedback ?? 1)

      return (
        <React.Fragment>
          {row.original.assignmentName}
          {type !== 'LESSON' && (
            <div className="text-sm font-normal text-gray-500">
              {round}/{row.original.maxRounds} Rounds
            </div>
          )}
        </React.Fragment>
      )
    }
  },
  {
    id: 'assignmentType',
    accessorKey: 'assignmentType.assignmentType',
    header: 'Assignment Type',
    cell: ({ row }) => {
      const value = row.original.assignmentType.assignmentType

      return (
        // Temporary
        <Badge variant={getBadgeVariant(value)} size="table">
          {value.toLowerCase()}
        </Badge>
      )
    }
  },
  {
    id: 'assignmentStatus',
    accessorKey: 'assignmentStatus.assignmentOverallStatusType.displayText',
    header: 'Assignment Status',
    cell: ({ row }) => {
      const assignmentStatus = row.original.assignmentStatus
      const value = assignmentStatus?.assignmentOverallStatusType

      if (!value || !value.displayText) {
        return (
          <StudentAssignmentModalButton
            data={row.original}
            triggerButton={
              <Badge variant="default" size="table" className="cursor-pointer">
                -
              </Badge>
            }
          />
        )
      }

      return (
        <StudentAssignmentModalButton
          data={row.original}
          triggerButton={
            <Badge
              variant={getBadgeVariant(value.displayText)}
              size="table"
              className="cursor-pointer"
            >
              {value.displayText}
            </Badge>
          }
        />
      )
    }
  },
  {
    id: 'assignmentProgress',
    accessorKey: 'assignmentStatus.submissionStatusType.submissionStatusTypeName',
    header: 'Assignment Progress',
    cell: ({ row }) => {
      const assignmentStatus = row.original.assignmentStatus
      const value = assignmentStatus?.submissionStatusType

      if (!value || !value.submissionStatusTypeName) {
        return (
          <Badge variant="default" size="table">
            N/A
          </Badge>
        )
      }

      return (
        <Badge variant={getBadgeVariant(value.submissionStatusTypeName)} size="table">
          {value.submissionStatusTypeName.toLowerCase()}
        </Badge>
      )
    }
  },
  {
    accessorKey: 'assignmentStatus.latestSubmission.submissionAt',
    header: 'Last Submission',
    cell: ({ row }) => {
      const { assignmentStatus } = row.original || {}
      const { latestSubmission } = assignmentStatus || {}

      if (!latestSubmission?.submissionAt) {
        return <>-</>
      }

      return (
        <div className="flex flex-col">
          <div>{format(new Date(latestSubmission.submissionAt), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(latestSubmission.submissionAt), 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    accessorKey: 'coaches',
    header: 'Effective Coach',
    cell: ({ row }) => {
      const coaches = row.original.coaches
      if (!coaches) {
        return <>-</>
      }
      return <EffectiveCoach coaches={coaches} />
    }
  },
  {
    id: 'view-link',
    header: 'View',
    cell: ({ row }) => {
      const triggerButton = (
        <Button
          title="View Assignment"
          className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
        >
          <ArrowRight className="text-primary" />
        </Button>
      )

      return <StudentAssignmentModalButton data={row.original} triggerButton={triggerButton} />
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return (
        <div className="ml-2">
          <ActionsEllipsisDropdown contentClassName="min-w-[60px] flex justify-center items-center">
            <StudentResetButton data={row.original} />
          </ActionsEllipsisDropdown>
        </div>
      )
    },
    header: 'Actions'
  }
]
