import { KnowledgePointRelationDto } from '@/services/LetterlyApi'
import { ColumnDef } from '@tanstack/react-table'
import { KnowledgePointOwnerActions } from './knowledge-point-owner-actions'

export const columns: ColumnDef<KnowledgePointRelationDto>[] = [
  {
    accessorKey: 'knowledgePoint.knowledgePointClassification.knowledgePointClassificationName',
    header: 'Classification'
  },
  {
    accessorKey: 'knowledgePoint.knowledgePointName',
    header: 'Knowledge Point'
  },
  {
    header: 'Owner',
    cell: ({ row }) => {
      return (
        <>
          <div className="font-semibold">{row.original.ownerType}</div>
          {row.original.ownerName}
        </>
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <KnowledgePointOwnerActions data={row.original} />
    },
    header: ''
  }
]
