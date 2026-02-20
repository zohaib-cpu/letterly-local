import { ColumnDef } from '@tanstack/react-table'

import { RubricNameDto } from '@/services/LetterlyApi'
import { RubricsActions } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubrics-actions'

export const columns: ColumnDef<RubricNameDto>[] = [
  {
    accessorKey: 'rubricName',
    header: 'Name'
  },
  {
    accessorKey: 'order',
    header: 'Sort order'
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <RubricsActions {...row.original} />
    },
    header: ''
  }
]
