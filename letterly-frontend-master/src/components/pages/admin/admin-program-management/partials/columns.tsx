import { ColumnDef } from '@tanstack/react-table'

import { ProgramDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'
import { ProgramActions } from './program-actions'

export const columns: ColumnDef<ProgramDto>[] = [
  {
    accessorKey: 'programName',
    header: 'Program name'
  },
  {
    accessorKey: 'language.languageName',
    header: 'Language'
  },
  {
    accessorKey: 'costUSD',
    header: 'Cost (USD)'
  },
  {
    accessorKey: 'subscription',
    header: 'Subscription',
    cell: ({ row }) => {
      return row.original.subscription ? <>Yes</> : <>No</>
    }
  },
  {
    header: 'Subscription date range',
    cell: ({ row }) => {
      const hasDates = row.original.subscriptionFrom || row.original.subscriptionTo

      if (!hasDates) {
        return <>-</>
      }

      return (
        <div className="flex flex-col">
          {row.original.subscriptionFrom && (
            <span>From: {format(new Date(row.original.subscriptionFrom), 'MM/dd/yyyy')}</span>
          )}
          {row.original.subscriptionTo && (
            <span>To: {format(new Date(row.original.subscriptionTo), 'MM/dd/yyyy')}</span>
          )}
        </div>
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <ProgramActions data={row.original} />
    },
    header: ''
  }
]
