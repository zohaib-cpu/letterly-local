import React from 'react'

import { ChevronDown, ChevronRight } from 'lucide-react'
import { ColumnDef } from '@tanstack/table-core'
import { Button } from '@/components/ui/button'
import { UserBillingDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'

export const columns: ColumnDef<UserBillingDto>[] = [
  {
    id: 'action',
    header: '',
    cell: ({ row }) => {
      if (!row.original.userCourses.length) return null

      return (
        <Button variant="ghost" onClick={() => row.toggleExpanded()} className="p-0 h-6 w-6">
          {row.getIsExpanded() ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </Button>
      )
    }
  },
  {
    header: 'Order name',
    accessorKey: 'id',
    cell: (val) => `#${val.getValue()}`
  },
  {
    header: 'Purchase date',
    accessorKey: 'paymentDate',
    cell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <div>{format(new Date(row.original.paymentDate), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(row.original.paymentDate), 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    header: 'Purchase value',
    accessorKey: 'paymentUSD',
    cell: (val) => `$${val.getValue()}`
  },
  {
    header: 'Course name',
    accessorKey: 'programType',
    cell: (val) => val.getValue()
  },
  {
    header: 'Purchase for:',
    accessorKey: 'user.fullUserName'
  }
]
