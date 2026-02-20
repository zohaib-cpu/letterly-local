import { Badge } from '@/components/ui/badge'
import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'

import { AssignmentDto } from '@/services/LetterlyApi'
import { CoachWorksheet } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-worksheet/coach-worksheet'
import { CoachEssay } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-essay/coach-essay'
import { CoachVideo } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/coach-video'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import React from 'react'
import { ResetButton } from '@/components/pages/coach/coach-dashboard/partials/reset-button'
import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { AdminAssignmentOverviewModal } from '@/components/common/admin-assignment-overview-modal'
import { ArrowRight } from 'lucide-react'
import { useIsAdmin } from '@/hooks/useIsAdmin'

type AssignmentComponentProps = {
  data: AssignmentDto
  triggerButton?: React.ReactNode
}

// Wrapper component for admin overview in student context
const StudentAssignmentModalButton: React.FC<{
  data: AssignmentDto
  triggerButton: React.ReactNode
}> = ({ data, triggerButton }) => {
  const isAdmin = useIsAdmin()

  if (isAdmin) {
    return (
      <AdminAssignmentOverviewModal
        data={data}
        studentId={data.assignmentStatus?.user?.id?.toString?.() || undefined}
      >
        <Button
          title="View Assignment"
          className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
        >
          {triggerButton}
        </Button>
      </AdminAssignmentOverviewModal>
    )
  }

  // For non-admin, use the original coach assignment type component
  const type = data.assignmentType.assignmentType
  const Component = getAssignmentComponent(type)
  return (
    <Button
      title="View Assignment"
      className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
    >
      <Component data={data} triggerButton={triggerButton} />
    </Button>
  )
}

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    id: 'classTopic',
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => {
      const studentId = row.original.assignmentStatus?.user?.id

      return (
        <AdminAssignmentOverviewModal data={row.original} studentId={studentId}>
          <Button
            type="button"
            variant="ghost"
            className="p-0 h-auto text-left flex-col items-start justify-start whitespace-normal"
          >
            <div className="font-semibold">{row.original.assignmentName}</div>
            <div>Lesson: {row.original.classTopic.title}</div>
            <div>Class: {row.original.class?.className}</div>
          </Button>
        </AdminAssignmentOverviewModal>
      )
    },
    size: 250,
    meta: {
      filterType: 'selectDropdown',
      filterLabel: 'Lesson'
    }
  },
  {
    id: 'student',
    accessorKey: 'assignmentStatus.user.fullUserName',
    header: 'Student',
    cell: ({ row }) => {
      return row.original.assignmentStatus?.user?.fullUserName || 'N/A'
    },
    meta: {
      filterType: 'selectDropdown'
    }
  },
  {
    id: 'coach',
    accessorKey: 'classTopic.coach.fullUserName',
    header: 'Coach',
    cell: ({ row }) => {
      const classCoach = row.original.classTopic?.class?.coach?.fullUserName
      const topicCoach = row.original.classTopic?.coach?.fullUserName

      // Prioritize class coach, fall back to topic coach
      const coachName = classCoach || topicCoach

      return (
        <React.Fragment>
          {coachName ? (
            <div>
              <div>{coachName}</div>
              <div className="text-xs text-gray-500">
                {classCoach ? 'Class Coach' : 'Topic Coach'}
              </div>
            </div>
          ) : (
            'N/A'
          )}
        </React.Fragment>
      )
    },
    meta: {
      filterType: 'selectDropdown'
    }
  },
  {
    id: 'assignmentType',
    accessorKey: 'assignmentType.assignmentType',
    header: 'Type',
    cell: ({ row }) => {
      const value = row.original.assignmentType.assignmentType

      return (
        <Badge variant={getBadgeVariant(value)} size="table">
          {value}
        </Badge>
      )
    },
    meta: {
      filterType: 'select'
    }
  },
  {
    id: 'assignmentStatus',
    accessorKey: 'assignmentStatus.assignmentOverallStatusType.displayText',
    header: 'Assignment Status',
    cell: ({ row }) => {
      const value = row.original.assignmentStatus?.assignmentOverallStatusType

      if (!value) {
        const studentId = row.original.assignmentStatus?.user?.id
        return (
          <AdminAssignmentOverviewModal data={row.original} studentId={studentId}>
            <Button type="button" variant="ghost" className="p-0 h-auto">
              <Badge variant="default" size="table" className="cursor-pointer">
                -
              </Badge>
            </Button>
          </AdminAssignmentOverviewModal>
        )
      }

      const studentId = row.original.assignmentStatus?.user?.id

      // Prefer backend-provided count; fall back to deriving from rounds
      const derivedRound = (() => {
        const latestSub = row.original.assignmentStatus?.latestSubmission as any
        const latestFb = row.original.assignmentStatus?.latestFeedback as any
        const subRound = latestSub?.submissionType?.round
        const fbRound = latestFb?.submissionType?.round
        return (
          (typeof subRound === 'number' && subRound) ||
          (typeof fbRound === 'number' && fbRound) ||
          undefined
        )
      })()

      const studentSubmissionCount = (row.original as any).studentSubmissionCount ?? derivedRound

      return (
        <AdminAssignmentOverviewModal data={row.original} studentId={studentId}>
          <Button type="button" variant="ghost" className="p-0 h-auto">
            <div className="flex flex-col items-start gap-1">
              <Badge
                variant={getBadgeVariant(value.assignmentOverallStatus)}
                size="table"
                className="cursor-pointer"
              >
                {value.displayText}
              </Badge>
              {typeof studentSubmissionCount === 'number' && (
                <Badge
                  variant="default"
                  className="bg-transparent border border-gray-400 text-gray-700 rounded-full px-2 py-0 text-xsm normal-case"
                >
                  {studentSubmissionCount} of {row.original.maxRounds ?? '—'} rounds
                </Badge>
              )}
            </div>
          </Button>
        </AdminAssignmentOverviewModal>
      )
    },
    size: 160,
    meta: {
      filterType: 'select'
    }
  },
  {
    accessorKey: 'dueDate',
    header: 'Student due date',
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.dueDate), 'MM/dd/yy')}</div>
        <div>{format(new Date(row.original.dueDate), 'h:mm a')}</div>
      </div>
    )
  },
  {
    accessorKey: 'lastSubmission',
    header: 'Last submission',
    cell: ({ row }) => {
      const submissionAt = row.original.assignmentStatus?.latestSubmission?.submissionAt

      return submissionAt ? (
        <div className="flex flex-col">
          <div>{format(new Date(submissionAt), 'MM/dd/yy')}</div>
          <div>{format(new Date(submissionAt), 'h:mm a')}</div>
        </div>
      ) : (
        'N/A'
      )
    }
  },
  {
    id: 'view-assignment',
    header: 'View',
    cell: ({ row }) => {
      return (
        <div className="flex justify-center items-center ml-[-20px]">
          <StudentAssignmentModalButton
            data={row.original}
            triggerButton={<ArrowRight className="text-primary" />}
          />
        </div>
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return (
        <div className="ml-2">
          <ActionsEllipsisDropdown contentClassName="min-w-[60px] flex justify-center items-center">
            <ResetButton data={row.original} />
          </ActionsEllipsisDropdown>
        </div>
      )
    },
    header: 'Actions'
  }
]

const AssignmentTypeComponents: Record<string, React.FC<AssignmentComponentProps>> = {
  ESSAY: CoachEssay,
  WORKSHEET: CoachWorksheet,
  VIDEO: CoachVideo,
  RECORDING: CoachVideo // RECORDING is the new name for VIDEO assignment type
}

const getAssignmentComponent = (type: string): React.FC<AssignmentComponentProps> => {
  const normalizedType = type.toUpperCase()
  return AssignmentTypeComponents[normalizedType] || (() => null)
}
