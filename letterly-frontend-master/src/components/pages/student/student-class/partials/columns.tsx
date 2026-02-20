import { ColumnDef } from '@tanstack/react-table'
import { Badge } from '../../../../ui/badge'
import { format } from 'date-fns'

import { AssignmentDto } from '../../../../../services/LetterlyApi'
import { getBadgeVariant } from '../../../../../utils/get-badge-variant'
import { getAssignmentComponent } from '../utils/assignment-components'
import React from 'react'

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    accessorKey: 'assignmentName',
    header: 'Assignment Name',
    cell: ({ row }) => {
      const { latestSubmission, latestFeedback } = row.original.assignmentStatus
      const type = row.original.assignmentType.assignmentType
      // @ts-expect-error API error
      const roundSubmission = latestSubmission?.submissionType?.round
      // @ts-expect-error API error
      const roundFeedback = latestFeedback?.submissionType?.round

      const round = Math.max(roundSubmission ?? 1, roundFeedback ?? 1)

      const Component = getAssignmentComponent(type)

      return (
        <React.Fragment>
          <div className="font-semibold text-primary">{row.original.assignmentName}</div>
          {type !== 'LESSON' && (
            <div className="text-sm font-normal text-gray-500">
              {round}/{row.original.maxRounds} Rounds
            </div>
          )}
          {/* Hidden dialog trigger button - programmatically clicked when row is clicked */}
          <div
            style={{
              position: 'absolute',
              left: '-9999px',
              width: '1px',
              height: '1px',
              overflow: 'hidden'
            }}
          >
            <Component
              data={row.original}
              triggerButton={<button type="button" data-row-id={row.id} aria-hidden="true" />}
            />
          </div>
        </React.Fragment>
      )
    },
    meta: {
      // Mark this column to enable row click functionality
      rowClickTrigger: true
    }
  },
  {
    id: 'assignmentType',
    accessorKey: 'assignmentType.assignmentType',
    header: 'Assignment Type',
    cell: ({ row }) => {
      const value = row.original.assignmentType.assignmentType

      return (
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
  }
]
