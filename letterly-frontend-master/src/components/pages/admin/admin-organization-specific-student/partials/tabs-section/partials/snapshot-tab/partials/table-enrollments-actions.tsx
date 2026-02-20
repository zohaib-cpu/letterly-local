import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { EditCoach } from './edit-coach-dialog/edit-coach'
import { RemoveEnrollmentStudentClassDialog } from '@/components/common/admin-enrollments'
import { useStudentId } from '@/hooks/useStudentId'
import { AdminAssignStudentClassCoach } from '@/components/common/admin-assign-student-class-coach-dialog/admin-assign-student-class-coach'

export const TableEnrollmentsActions = ({ data }: { data: any }) => {
  const { studentId } = useStudentId()
  const hasClassData = data?.class?.id && data?.class?.className

  return (
    <ActionsEllipsisDropdown>
      <EditCoach data={data} />

      <AdminAssignStudentClassCoach studentId={studentId} />
      {hasClassData && (
        <RemoveEnrollmentStudentClassDialog className={data.class.className} id={data.class.id} />
      )}
    </ActionsEllipsisDropdown>
  )
}
