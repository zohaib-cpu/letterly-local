import { ColumnDef } from '@tanstack/react-table'

import { CourseDto } from '@/services/LetterlyApi'
import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { EditCourse } from './courses-dialog/edit-course'
import { DeleteCourseDialog } from './courses-dialog/delete-course-dialog'
import { ViewCourse } from './courses-dialog/view-course'

export const columns: ColumnDef<CourseDto>[] = [
  {
    accessorKey: 'courseName',
    header: 'Course name'
  },
  {
    accessorKey: 'program.programName',
    header: 'Program'
  },
  {
    header: 'Sub-Courses',
    cell: ({ row }) => {
      const { subCourses } = row.original

      if (!subCourses || subCourses.length === 0) {
        return <>-</>
      }

      return (
        <div className="space-y-0.5">
          {subCourses.map((sc) => (
            <div key={sc.id} className="text-sm">
              {sc.courseName}
            </div>
          ))}
        </div>
      )
    }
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
    id: 'actions',
    cell: ({ row }) => {
      return (
        <ActionsEllipsisDropdown>
          <EditCourse data={row.original} />
          <ViewCourse {...row.original} />
          <DeleteCourseDialog courseName={row.original.courseName} id={row.original.id} />
        </ActionsEllipsisDropdown>
      )
    },
    header: ''
  }
]
