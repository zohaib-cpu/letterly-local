import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { AddEnrollmentClass } from '@/components/common/admin-enrollments'

export const AddEnrollmentAction = () => {
  return (
    <div className="flex justify-end">
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button>+ Add Enrollment</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-full text-base">
          <AddEnrollmentClass />
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
