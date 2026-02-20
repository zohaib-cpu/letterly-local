import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { FormText } from '@/components/common/form/components/form-text'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { NOTE_SCHEMA } from './schemas'
import { useState } from 'react'
import { useSubmitAddNote } from './hooks/useSubmitAddNote'
import { useSubmitUpdateNote } from './hooks/useSubmitUpdateNote'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from './consts'
import { useStudentId } from '@/hooks/useStudentId'
import { NoteProps } from './types'

interface NoteFormProps {
  initialData?: Pick<NoteProps, 'id' | 'title' | 'note'>
  onClose?: () => void
  isVisible?: boolean
}

export const NoteForm = ({ initialData, onClose, isVisible: propIsVisible }: NoteFormProps) => {
  const { studentId } = useStudentId()
  const [isFormVisible, setIsFormVisible] = useState(false)
  const addNote = useSubmitAddNote(studentId)
  const updateNote = useSubmitUpdateNote(studentId)

  const isVisible = propIsVisible ?? isFormVisible
  const isEditing = !!initialData

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: isEditing
        ? {
            [FORM_FIELD.TITLE]: initialData.title,
            [FORM_FIELD.CONTENT]: initialData.note
          }
        : {
            [FORM_FIELD.TITLE]: '',
            [FORM_FIELD.CONTENT]: ''
          }
    },
    NOTE_SCHEMA
  )

  const handleClose = () => {
    if (onClose) {
      onClose()
    } else {
      setIsFormVisible(false)
    }
    form.reset()
  }

  const onSubmit = form.handleSubmit(async (data) => {
    if (isEditing && initialData?.id) {
      await updateNote(initialData.id, data)
    } else {
      await addNote(data)
    }
    handleClose()
  })

  if (!isVisible) {
    return (
      <Button onClick={() => setIsFormVisible(true)} variant="default" className="my-4">
        + Add note
      </Button>
    )
  }

  return (
    <FormProvider {...form}>
      <form
        onSubmit={onSubmit}
        className="max-w-2xl p-6 border rounded-lg shadow-sm space-y-4 bg-white my-4"
      >
        <FormText
          label={FORM_LABEL[FORM_FIELD.TITLE]}
          name={FORM_FIELD.TITLE}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.TITLE]}
          required
          wrapperClass="space-y-2"
          className="w-full"
        />
        <FormTextArea
          label={FORM_LABEL[FORM_FIELD.CONTENT]}
          name={FORM_FIELD.CONTENT}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.CONTENT]}
          required
          className="resize-none min-h-[100px] mb-4"
        />
        <div className="flex justify-end gap-4">
          <Button variant="outlined" type="button" onClick={handleClose}>
            Close
          </Button>
          <SubmitButton>{isEditing ? 'Save changes' : 'Add a note'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
