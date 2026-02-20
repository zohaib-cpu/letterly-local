import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AssignCoach } from './assign-coach-dialog/assign-coach'
import { AdminStudentDto } from '@/services/LetterlyApi'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import { slugify } from '@/utils/slugify'
import { AddEnrollmentClass } from '@/components/common/admin-enrollments'
import { AssignParent } from './assign-parent-dialog/assign-parent'
import { useScope } from '@/hooks/useScope'
import { AdminAssignStudentClassCoach } from '@/components/common/admin-assign-student-class-coach-dialog/admin-assign-student-class-coach'

export const StudentActions = ({ data }: { data: AdminStudentDto }) => {
  const { currentScope } = useScope()

  return (
    <ActionsEllipsisDropdown contentClassName="w-full max-w-[200px]">
      <DropdownMenuItem asChild>
        <Link
          href={`${currentScope}${Routes.ADMIN_STUDENTS}/${slugify(data.fullUserName)}.${data.id}?${URL_PARAMS.STUDENT_ID}=${data.id}`}
        >
          Show profile
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem asChild>
        <Link
          href={`${currentScope}${Routes.ADMIN_STUDENTS}/${slugify(data.fullUserName)}.${data.id}?${URL_PARAMS.STUDENT_ID}=${data.id}&activeTab=assignments`}
        >
          Student Assignments
        </Link>
      </DropdownMenuItem>
      <AssignParent data={data} />
      <AssignCoach data={data} />
      <AdminAssignStudentClassCoach studentId={data.id} />
      <AddEnrollmentClass id={data.id} />
      <DropdownMenuItem asChild>
        <Link
          href={`${currentScope}${Routes.ADMIN_STUDENTS}/${slugify(data.fullUserName)}.${data.id}?${URL_PARAMS.STUDENT_ID}=${data.id}&activeTab=notes`}
        >
          Show notes
        </Link>
      </DropdownMenuItem>
    </ActionsEllipsisDropdown>
  )
}
