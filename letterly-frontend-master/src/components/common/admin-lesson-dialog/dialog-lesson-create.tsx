import React from 'react'
import { useClassId } from '@/hooks/useClassId'
import { ClassTopicDto } from '@/services/LetterlyApi'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { LESSON_STEPS } from './steps'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export const DialogLessonCreate: React.FC<{ data?: ClassTopicDto }> = (props) => {
  const { classId } = useClassId()
  const { data } = props

  return (
    <DialogFormProvider
      steps={LESSON_STEPS({ currentClassId: classId, isEdit: false })}
      header="Add new lesson"
      triggerButton={
        <Button variant="outlined" className="gap-2">
          <Plus size={14} /> Add Lesson
        </Button>
      }
      initialDialogData={{
        ...data
      }}
    />
  )
}
