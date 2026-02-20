import { ColumnDef } from '@tanstack/react-table'

import { MyStudentsDto } from '../../../../../services/LetterlyApi'
import { TableStudentsAction } from './table-students-action'
import { format } from 'date-fns'

export const columns: ColumnDef<MyStudentsDto>[] = [
  {
    accessorKey: 'firstName',
    header: 'Name',
    cell: ({ row }) => {
      return (
        <div>
          {row.original.firstName} {row.original.lastName}
        </div>
      )
    }
  },
  {
    accessorKey: 'assignmentsCount',
    header: 'Assignments'
  },
  {
    accessorKey: 'waitingForFeedbackCount',
    header: 'Waiting for feedback'
  },
  {
    accessorKey: 'earliestDueDate',
    header: 'Due Date',
    cell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <div>{format(new Date(row.original.earliestDueDate), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(row.original.earliestDueDate), 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    accessorKey: 'earliestFeedbackDate',
    header: 'Feedback Due date',
    cell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <div>{format(new Date(row.original.earliestFeedbackDate), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(row.original.earliestFeedbackDate), 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    header: 'Coach Type',
    accessorKey: 'coachType'
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <TableStudentsAction studentId={row.original.studentId} />
    },
    header: ''
  }
]
