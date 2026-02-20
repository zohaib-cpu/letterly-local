import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { ClassTopicDto } from '@/services/LetterlyApi'
import { DialogLessonEdit } from '@/components/common/admin-lesson-dialog/dialog-lesson-edit'
import { DialogLessonViewDetails } from '@/components/common/admin-lesson-dialog/dialog-lesson-view-details'
import { DialogLessonDelete } from '@/components/common/admin-lesson-dialog/dialog-lesson-delete'

export const LessonActions = ({ data }: { data: ClassTopicDto }) => {
  return (
    <ActionsEllipsisDropdown>
      <DialogLessonViewDetails data={data} />
      <DialogLessonEdit data={data} dropdownMenuButton />
      <DialogLessonDelete
        classId={data.class.id}
        id={data.id}
        title={data.title}
        variant="dropdownButton"
      />
    </ActionsEllipsisDropdown>
  )
}
