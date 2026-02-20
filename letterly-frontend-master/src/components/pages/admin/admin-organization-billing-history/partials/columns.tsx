import React from 'react'

import { ColumnDef } from '@tanstack/table-core'
import { format } from 'date-fns'
import { AdminUpdatedPaymentDto } from '@/services/LetterlyApi'

export const columns: ColumnDef<AdminUpdatedPaymentDto>[] = [
  {
    header: 'Purchase Date',
    accessorKey: 'paymentDate',
    cell: ({ row }) => {
      // If not paid, return N/A
      if (row.original.paymentPending) {
        return 'N/A'
      }
      const date = new Date(row.original.paymentDate)
      return (
        <div className="flex flex-col">
          <div>{format(date, 'MM/dd/yyyy')}</div>
          <div>{format(date, 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    header: 'Payment Status',
    accessorKey: 'paymentPending',
    cell: (cell) => {
      const value = cell.getValue() as boolean
      return value ? 'Pending' : 'Paid'
    }
  },
  {
    header: 'Parent Full Name',
    accessorKey: 'parentFullName',
    cell: (cell) => {
      const value = cell.getValue() as string | undefined
      return value && value.trim().length > 0 ? value : 'N/A'
    }
  },
  {
    header: 'Parent Email',
    accessorKey: 'parentEmail',
    cell: (cell) => {
      const value = cell.getValue() as string | undefined
      return value && value.trim().length > 0 ? value : 'N/A'
    }
  },
  {
    header: 'Student Full Name',
    accessorKey: 'studentFullName'
  },
  {
    header: 'Student Email',
    accessorKey: 'studentEmail'
  },
  {
    header: 'Program',
    accessorKey: 'programName'
  },
  {
    header: 'Course',
    accessorKey: 'courseName'
  },
  {
    header: 'Class',
    accessorKey: 'className'
  },
  {
    header: 'Promo Code',
    accessorKey: 'promoCode',
    cell: (cell) => {
      const value = cell.getValue() as string | undefined
      return value && value.trim().length > 0 ? value : 'N/A'
    }
  },
  {
    header: 'Amount',
    accessorKey: 'paymentUSD',
    cell: (cell) => {
      const value = cell.getValue() as number
      if (value == null) return '$0.00'
      return `$${Number(value).toFixed(2)}`
    }
  },
  {
    header: 'Order ID',
    accessorKey: 'paymentId',
    cell: (cell) => {
      const value = cell.getValue() as string | undefined
      if (!value || value === 'N/A') return 'N/A'
      return `#${value}`
    }
  }
]
