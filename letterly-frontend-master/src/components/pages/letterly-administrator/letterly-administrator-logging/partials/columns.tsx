import { ColumnDef } from '@tanstack/react-table'

import { AuthEvent } from '../../../../../services/LetterlyApi'
import { format } from 'date-fns'

export const columns: ColumnDef<AuthEvent>[] = [
  {
    accessorKey: 'event',
    header: 'Event'
  },
  {
    accessorKey: 'organization',
    header: 'Organization'
  },
  {
    accessorKey: 'user',
    header: 'User'
  },
  {
    accessorKey: 'data.message',
    header: 'Message'
  },
  {
    accessorKey: 'data.status',
    header: 'Status'
  },
  {
    accessorKey: 'createdAt',
    header: 'Date',
    cell: ({ row }) => {
      return format(row.original.createdAt, 'MMMM d, yyyy h:mm a')
    }
  }
]
