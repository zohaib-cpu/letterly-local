import { ColumnDef } from '@tanstack/react-table'
import { ArrowRight } from 'lucide-react'
import { StudentEssay } from '../../../../common/student-assignments-dialogs/student-essay/student-essay'
import { StudentWorksheet } from '../../../../common/student-assignments-dialogs/student-worksheet/student-worksheet'
import { StudentLesson } from '../../../../common/student-assignments-dialogs/student-lesson/student-lesson'
import { StudentVideo } from '../../../../common/student-assignments-dialogs/student-video/student-video'
import { Badge } from '../../../../ui/badge'
import { format } from 'date-fns'
import { Button } from '../../../../ui/button'

import { AssignmentDto } from '../../../../../services/LetterlyApi'
import { getBadgeVariant } from '../../../../../utils/get-badge-variant'
import React from 'react'
import { StudentTableEffectiveCoach } from '@/components/common/student-table-effective-coach/student-table-effective-coach'
import { AssignmentPageLink } from './assignment-page-link'

type AssignmentComponentProps = {
  data: AssignmentDto
  triggerButton?: React.ReactNode
}

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    accessorKey: 'assignmentName',
    header: 'Assignment Name',
    cell: ({ row }) => {
      const { latestSubmission, latestFeedback } = row.original.assignmentStatus || {}
      const type = row.original.assignmentType.assignmentType
      // @ts-expect-error API error
      const roundSubmission = latestSubmission?.submissionType?.round
      // @ts-expect-error API error
      const roundFeedback = latestFeedback?.submissionType?.round

      const round = Math.max(roundSubmission ?? 1, roundFeedback ?? 1)

      return (
        <React.Fragment>
          <div className="font-semibold text-primary">{row.original.assignmentName}</div>
          {type !== 'LESSON' && (
            <div className="text-sm font-normal text-gray-500">
              {round}/{row.original.maxRounds} Rounds
            </div>
          )}
          <div>Lesson: {row.original.classTopic.title}</div>
          <div>Class: {row.original.class?.className}</div>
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
        return (
          <Badge variant="default" size="table">
            -
          </Badge>
        )
      }

      return (
        <Badge variant={getBadgeVariant(value.displayText)} size="table">
          {value.displayText}
        </Badge>
      )
    },
    meta: {
      filterType: 'select'
    }
  },
  {
    id: 'assignmentProgress',
    accessorKey: 'assignmentStatus.submissionStatusType.submissionStatusTypeName',
    header: 'Assignment Progress',
    cell: ({ row }) => {
      const value = row.original.assignmentStatus?.submissionStatusType

      if (!value) {
        return (
          <Badge variant="default" size="table">
            -
          </Badge>
        )
      }

      return (
        <Badge variant={getBadgeVariant(value.submissionStatusTypeName)} size="table">
          {value.submissionStatusTypeName.toLowerCase()}
        </Badge>
      )
    },
    meta: {
      filterType: 'select'
    }
  },
  {
    accessorKey: 'dueDate',
    header: 'Due Date',
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.dueDate), 'MM/dd/yyyy')}</div>
        <div>{format(new Date(row.original.dueDate), 'h:mm a')}</div>
      </div>
    ),
    meta: {
      filterType: 'range'
    }
  },
  {
    accessorKey: 'coaches',
    header: 'Effective Coach',
    cell: ({ row }) => <StudentTableEffectiveCoach coaches={row.original.coaches} />
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const type = row.original.assignmentType.assignmentType

      // For LESSON, ESSAY, WORKSHEET, and RECORDING types, navigate to the new page instead of opening modal
      if (['LESSON', 'ESSAY', 'WORKSHEET', 'RECORDING'].includes(type)) {
        return (
          <AssignmentPageLink
            assignmentId={row.original.id}
            assignmentName={row.original.assignmentName}
            assignmentType={type}
          />
        )
      }

      // Fallback to modal for any other assignment types
      const Component = getAssignmentComponent(type)

      const triggerButton = (
        <Button
          variant="link"
          className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
          title={row.original.assignmentName}
        >
          <ArrowRight className="h-4 w-4 text-primary" />
        </Button>
      )

      return <Component data={row.original} triggerButton={triggerButton} />
    },
    header: 'View'
  }
]

const AssignmentTypeComponents: Record<string, React.FC<AssignmentComponentProps>> = {
  ESSAY: StudentEssay,
  WORKSHEET: StudentWorksheet,
  LESSON: StudentLesson,
  RECORDING: StudentVideo // RECORDING assignment type (previously called VIDEO)
}

const getAssignmentComponent = (type: string): React.FC<AssignmentComponentProps> => {
  const normalizedType = type.toUpperCase()
  return AssignmentTypeComponents[normalizedType] || (() => <></>)
}
