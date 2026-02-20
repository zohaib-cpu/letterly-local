import { ColumnDef } from '@tanstack/react-table'

import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { Publication } from './publication-dialog/publication'
import { format } from 'date-fns'

export const columns: ColumnDef<any>[] = [
  {
    accessorKey: 'assignment.assignmentName',
    header: 'Name',
    size: 250
  },
  {
    accessorKey: 'student.fullUserName',
    header: 'Author'
  },
  {
    header: 'Last Update',
    cell: ({ row }) => {
      const { submissionAt } = row.original

      return (
        <div className="flex flex-col">
          <div>{format(new Date(submissionAt), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(submissionAt), 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return (
        <ActionsEllipsisDropdown>
          <Publication data={row.original} />
          {/* <DropdownMenuItem>Action 2</DropdownMenuItem> */}
        </ActionsEllipsisDropdown>
      )
    },
    header: ''
  }
]
