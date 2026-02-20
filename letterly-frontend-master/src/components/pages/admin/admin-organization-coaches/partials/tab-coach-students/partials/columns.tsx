import { ColumnDef } from '@tanstack/react-table'
import { AdminCoachStudentDto } from '@/services/LetterlyApi'
import { RelationshipColumn } from './relationship-column'

export const columns: ColumnDef<AdminCoachStudentDto>[] = [
  {
    accessorKey: 'fullUserName',
    header: 'Student'
  },
  {
    accessorKey: 'email',
    header: 'Email'
  },
  {
    header: 'Coach Relations',
    cell: ({ row }) => {
      const { relationships } = row.original

      return <RelationshipColumn relationships={relationships} />
    }
  }
]
