import { ColumnDef } from '@tanstack/react-table'
import { TableEnrollmentsActions } from './table-enrollments-actions'

// TODO sprawdz course gdy null
export const columns: ColumnDef<any>[] = [
  {
    accessorKey: 'course.program.programName',
    header: 'Program'
  },
  {
    accessorKey: 'course.courseName',
    header: 'Course'
  },
  {
    accessorKey: 'class.className',
    header: 'Class'
  },
  {
    header: 'Class Coach / User Coach',
    cell: ({ row }) => {
      const coaches = row.original.coaches

      if (!coaches) {
        return <></>
      }

      return (
        <>
          {/* TODO: missing types */}
          {Object.entries(coaches).map(([key, coachData]: [any, any]) => {
            return (
              <div key={key} className="flex gap-1 flex-wrap mb-1">
                <span className="text-sm font-semibold">{coachData.label}:</span>
                {coachData.value ? (
                  <span className="text-sm">{coachData.value.fullUserName}</span>
                ) : (
                  <>N/A</>
                )}
              </div>
            )
          })}
        </>
      )
    }
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => <TableEnrollmentsActions data={row.original} />
  }
]
