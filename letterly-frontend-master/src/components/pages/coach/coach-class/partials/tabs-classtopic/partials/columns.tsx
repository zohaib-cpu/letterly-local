import { Badge } from '../../../../../../ui/badge'
import { ColumnDef } from '@tanstack/react-table'

import { AssignmentDto } from '../../../../../../../services/LetterlyApi'
import { getBadgeVariant } from '../../../../../../../utils/get-badge-variant'
import { DialogUpdateAssignment } from '@/components/pages/coach/coach-class/partials/dialog-update-assignment/dialog-update-assignment'

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    id: 'assignmentName',
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => (
      <div>
        <div className="font-semibold">{row.original.assignmentName}</div>
      </div>
    )
  },
  {
    accessorKey: 'type',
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
    id: 'actions',
    header: 'View',
    cell: ({ row }) => {
      return <DialogUpdateAssignment data={row.original} />
    }
  }
]
