import { KnowledgePointDto } from '@/services/LetterlyApi'
import { ColumnDef } from '@tanstack/react-table'
import { KnowledgePointActions } from './knowledge-point-actions'

export const columns: ColumnDef<KnowledgePointDto>[] = [
  {
    accessorKey: 'knowledgePointClassification.knowledgePointClassificationName',
    header: 'Classification'
  },
  {
    accessorKey: 'knowledgePointName',
    header: 'Knowledge Point'
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <KnowledgePointActions data={row.original} />
    },
    header: ''
  }
]
