import { ColumnDef } from '@tanstack/react-table'

import { PromoCodeExtendedDto } from '@/services/LetterlyApi'
import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { format } from 'date-fns'
import { DeletePromoCodeDialog } from './promo-codes-dialog/delete-promo-code-dialog'
import { EditPromoCode } from './promo-codes-dialog/edit-promo-code'

export const columns: ColumnDef<PromoCodeExtendedDto>[] = [
  {
    id: 'promoCode',
    accessorKey: 'promoCode',
    header: 'Promo code',
    enableSorting: true,
    meta: {
      filterType: 'text'
    }
  },
  {
    id: 'course',
    accessorKey: 'course.courseName',
    header: 'Course',
    enableSorting: true,
    cell: ({ row }) => {
      return row.original.course?.courseName || 'No Course'
    },
    meta: {
      filterType: 'selectDropdown'
    }
  },
  {
    id: 'discount',
    accessorFn: (row) => {
      if (row.discountPercentage) {
        return `P${String(row.discountPercentage).padStart(5, '0')}`
      }
      if (row.discountValue) {
        return `D${String(row.discountValue).padStart(8, '0')}`
      }
      return 'Z00000000'
    },
    header: 'Discount',
    enableSorting: true,
    cell: ({ row }) => {
      const { discountPercentage, discountValue } = row.original

      return discountPercentage ? (
        <>{discountPercentage}%</>
      ) : discountValue ? (
        <>${discountValue}</>
      ) : (
        <></>
      )
    },
    meta: {
      filterType: 'range'
    }
  },
  {
    id: 'active',
    accessorKey: 'active',
    header: 'Status',
    enableSorting: true,
    cell: ({ row }) => {
      const { active } = row.original

      return active ? <>Active</> : <>Inactive</>
    },
    meta: {
      filterType: 'boolean',
      filterLabel: 'Status'
    }
  },
  {
    id: 'validStartDate',
    header: 'Start Date',
    enableSorting: true,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.validStartDate), 'MM/dd/yyyy')}</div>
        <div>{format(new Date(row.original.validStartDate), 'h:mm a')}</div>
      </div>
    ),
    meta: {
      filterType: 'range'
    }
  },
  {
    id: 'validEndDate',
    header: 'End Date',
    enableSorting: true,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.validEndDate), 'MM/dd/yyyy')}</div>
        <div>{format(new Date(row.original.validEndDate), 'h:mm a')}</div>
      </div>
    ),
    meta: {
      filterType: 'range'
    }
  },
  {
    id: 'createdAt',
    header: 'Created at',
    enableSorting: true,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.createdAt), 'MM/dd/yyyy')}</div>
        <div>{format(new Date(row.original.createdAt), 'h:mm a')}</div>
      </div>
    ),
    meta: {
      filterType: 'range'
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return (
        <ActionsEllipsisDropdown>
          <EditPromoCode data={row.original} />
          <DeletePromoCodeDialog id={row.original.id} promoCode={row.original.promoCode} />
        </ActionsEllipsisDropdown>
      )
    },
    header: ''
  }
]
