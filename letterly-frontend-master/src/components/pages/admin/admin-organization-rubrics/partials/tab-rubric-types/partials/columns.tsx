import { ColumnDef } from '@tanstack/react-table'

import { RubricTypeDto } from '@/services/LetterlyApi'
import { RubricsActions } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/rubric-types-actions'

export const columns: ColumnDef<RubricTypeDto>[] = [
  {
    accessorKey: 'rubricType',
    header: 'Name'
  },
  {
    accessorKey: 'maxGrade',
    header: 'Max Score'
  },
  {
    accessorKey: 'totalGrade',
    header: 'Total Grade',
    cell: ({ row }) => {
      const { totalGrade } = row.original

      return <div>{totalGrade ? 'Yes' : '-'}</div>
    }
  },
  {
    accessorKey: 'rubricName.rubricName',
    header: 'Rubric'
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
