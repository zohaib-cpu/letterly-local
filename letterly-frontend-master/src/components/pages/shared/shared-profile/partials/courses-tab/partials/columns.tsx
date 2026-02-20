import { ColumnDef } from '@tanstack/react-table'
import { UserCourseDto } from '../../../../../../../services/LetterlyApi'
import { format } from 'date-fns'

export const columns: ColumnDef<UserCourseDto>[] = [
  {
    accessorKey: 'course.courseName',
    header: 'Course'
  },
  {
    accessorKey: 'costChargedUSD',
    header: 'Cost charged (USD)'
  },
  {
    header: 'Date',
    cell: ({ row }) => {
      const { paymentDate } = row.original

      return paymentDate ? (
        <div className="flex flex-col">
          <div>{format(new Date(paymentDate), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(paymentDate), 'h:mm a')}</div>
        </div>
      ) : null
    }
  }
]
