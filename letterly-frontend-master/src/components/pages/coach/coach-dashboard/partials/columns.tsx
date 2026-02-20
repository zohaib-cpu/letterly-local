import { Badge } from '../../../../ui/badge'
import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'

import { AssignmentDto } from '../../../../../services/LetterlyApi'
import { CoachWorksheet } from './assignments-dialogs/coach-worksheet/coach-worksheet'
import { CoachEssay } from './assignments-dialogs/coach-essay/coach-essay'
import { CoachVideo } from './assignments-dialogs/coach-video/coach-video'
import { getBadgeVariant } from '../../../../../utils/get-badge-variant'
import React from 'react'
import { ResetButton } from './reset-button'
import { calculateTimeRemaining, formatPart } from '@/utils/calculateTimeRemaining'
import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

type AssignmentComponentProps = {
  data: AssignmentDto
  triggerButton?: React.ReactNode
}

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    id: 'classTopic',
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => {
      return (
        <React.Fragment>
          <div className="font-semibold">{row.original.assignmentName}</div>
          <div>Lesson: {row.original.classTopic.title}</div>
          <div>Class: {row.original.class?.className}</div>
        </React.Fragment>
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
    accessorKey: 'timeRemaining',
    header: 'Time Remaining',
    cell: ({ row }) => {
      const status =
        row.original.assignmentStatus.assignmentOverallStatusType?.assignmentOverallStatus

      if (status === 'COMPLETED' || status.includes('FEEDBACK') || status === 'TO_BE_PUBLISHED') {
        return <>Done</>
      }

      const feedbackDue = row.original.assignmentStatus.latestSubmission?.feedbackDue

      if (!feedbackDue) {
        return <div>N/A</div>
      }

      const timeRemaining = calculateTimeRemaining(feedbackDue)
      const { days, hours, minutes } = timeRemaining.raw

      return (
        <div className="flex flex-col">
          {timeRemaining.isOverdue ? (
            <>
              {days !== 0 && <span>{`-${formatPart(Math.abs(days), 'day')},`}</span>}
              {hours !== 0 && <span>{`-${formatPart(Math.abs(hours), 'hour')},`}</span>}
              {minutes !== 0 && <span>{`-${formatPart(Math.abs(minutes), 'minute')}`}</span>}
            </>
          ) : (
            <>
              {days > 0 && <span>{`${formatPart(days, 'day')},`}</span>}
              {hours > 0 && <span>{`${formatPart(hours, 'hour')},`}</span>}
              {minutes > 0 && <span>{formatPart(minutes, 'minute')}</span>}
            </>
          )}
        </div>
      )
    }
  },
  {
    id: 'feedbackDate',
    accessorKey: 'feedbackDueDate',
    header: 'Feedback Due date',
    cell: ({ row }) => {
      const feedbackDue = row.original.assignmentStatus.latestSubmission?.feedbackDue

      return feedbackDue ? (
        <div className="flex flex-col">
          <div>{format(new Date(feedbackDue), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(feedbackDue), 'h:mm a')}</div>
        </div>
      ) : (
        'N/A'
      )
    },
    meta: {
      filterType: 'range'
    }
  },
  {
    id: 'assignmentStatus',
    accessorKey: 'assignmentStatus.assignmentOverallStatusType.displayText',
    header: 'Assignment Status',
    cell: ({ row }) => {
      const value = row.original.assignmentStatus?.assignmentOverallStatusType

      if (!value) {
        return (
          <Badge variant="default" size="table">
            -
          </Badge>
        )
      }

      return (
        <Badge variant={getBadgeVariant(value.assignmentOverallStatus)} size="table">
          {value.displayText}
        </Badge>
      )
    },
    size: 160,
    meta: {
      filterType: 'select'
    }
  },
  {
    id: 'dueDateWeek',
    accessorKey: 'dueDateWeek',
    header: 'Week number',
    meta: {
      filterType: 'selectDropdown'
    }
  },
  {
    accessorKey: 'dueDate',
    header: 'Student due date',
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.dueDate), 'MM/dd/yyyy')}</div>
        <div>{format(new Date(row.original.dueDate), 'h:mm a')}</div>
      </div>
    )
  },
  {
    accessorKey: 'lastSubmission',
    header: 'Last submission',
    cell: ({ row }) => {
      const submissionAt = row.original.assignmentStatus.latestSubmission?.submissionAt

      return submissionAt ? (
        <div className="flex flex-col">
          <div>{format(new Date(submissionAt), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(submissionAt), 'h:mm a')}</div>
        </div>
      ) : (
        'N/A'
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const type = row.original.assignmentType.assignmentType
      const Component = getAssignmentComponent(type)

      return (
        <ActionsEllipsisDropdown>
          <Component
            data={row.original}
            triggerButton={
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                Go to {type.charAt(0) + type.slice(1).toLowerCase()}
              </DropdownMenuItem>
            }
          />
          <ResetButton data={row.original} />
        </ActionsEllipsisDropdown>
      )
    },
    header: ''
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
