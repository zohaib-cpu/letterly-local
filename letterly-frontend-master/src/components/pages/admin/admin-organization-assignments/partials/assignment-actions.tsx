import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { EditAssignment } from '@/components/common/admin-assignment-dialog'
import { AssignmentDto } from '@/services/LetterlyApi'
import { SubmissionsLink } from './submissions-link'
import { StudentsLink } from './students-link'
import { CloneAssigment } from '@/components/pages/admin/admin-organization-assignments/partials/clone-assignments/clone-assigment'

// TODO: informacije o students
export const AssignmentActions = ({ data }: { data: AssignmentDto }) => {
  return (
    <ActionsEllipsisDropdown>
      <EditAssignment data={data} extraParam={[]} />
      <DropdownMenuItem>
        <StudentsLink id={data.id} />
      </DropdownMenuItem>
      <DropdownMenuItem>
        <SubmissionsLink title={data.assignmentName} />
      </DropdownMenuItem>
      <CloneAssigment data={data} />
    </ActionsEllipsisDropdown>
  )
}
