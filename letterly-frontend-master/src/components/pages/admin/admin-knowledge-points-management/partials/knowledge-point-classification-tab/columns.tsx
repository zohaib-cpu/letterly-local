import { KnowledgePointClassificationDto } from '@/services/LetterlyApi'
import { ColumnDef } from '@tanstack/react-table'
import { ClassificationActions } from './classification-actions'

export const columns: ColumnDef<KnowledgePointClassificationDto>[] = [
  {
    accessorKey: 'knowledgePointClassificationName',
    header: 'Classification'
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <ClassificationActions data={row.original} />
    },
    header: ''
  }
]
