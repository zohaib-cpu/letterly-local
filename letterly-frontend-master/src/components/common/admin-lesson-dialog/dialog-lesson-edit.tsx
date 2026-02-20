import React from 'react'
import { useClassId } from '@/hooks/useClassId'
import { ClassTopicDto } from '@/services/LetterlyApi'
import { PencilLine } from 'lucide-react'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { LESSON_STEPS } from './steps'
import { Button } from '@/components/ui/button'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const DialogLessonEdit: React.FC<{
  data: ClassTopicDto
  dropdownMenuButton?: boolean
  triggerButton?: React.ReactNode
}> = (props) => {
  const { classId } = useClassId()
  const { data, dropdownMenuButton = false, triggerButton } = props

  const defaultTriggerButton = !dropdownMenuButton ? (
    <Button variant="outlined" className="gap-2">
      <PencilLine size={14} /> Edit Lesson
    </Button>
  ) : (
    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit Lesson</DropdownMenuItem>
  )

  return (
    <DialogFormProvider
      steps={LESSON_STEPS({ currentClassId: classId, isEdit: true })}
      header={`Edit '${data.title}' lesson`}
      triggerButton={triggerButton || defaultTriggerButton}
      initialDialogData={{
        ...data
      }}
    />
  )
}
