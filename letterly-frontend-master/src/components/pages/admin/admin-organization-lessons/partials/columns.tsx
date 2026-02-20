import { ColumnDef } from '@tanstack/react-table'
import { ClassTopicDto } from '@/services/LetterlyApi'
import Image from 'next/image'
import { LessonActions } from '@/components/pages/admin/admin-organization-lessons/partials/lesson-actions'
import { format } from 'date-fns'

export const columns: ColumnDef<ClassTopicDto>[] = [
  {
    header: '',
    accessorKey: 'image',
    size: 120,
    cell: ({ row }) => {
      return (
        row.original.image && (
          <div className="relative h-20">
            <Image
              src={`/api/${row.original.image.documentUrl}`}
              alt={`Test`}
              layout="fill"
              objectFit="cover"
            />
          </div>
        )
      )
    }
  },
  {
    accessorKey: 'title',
    header: 'Name'
  },
  {
    accessorKey: 'class.startAt',
    header: 'Start Date',
    cell: ({ row }) => {
      return format(row.original.class.startAt, 'LLL dd, y')
    }
  },
  {
    accessorKey: 'class.endAt',
    header: 'End Date',
    cell: ({ row }) => {
      return format(row.original.class.startAt, 'LLL dd, y')
    }
  },
  {
    accessorKey: 'class.duration',
    header: 'Duration',
    cell: ({ row }) => {
      const days = row.original.class.duration === 1 ? 'day' : 'days'

      return `${row.original.class.duration} ${days}`
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <LessonActions data={row.original} />
    },
    header: ''
  }
]
