import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { ADMIN_ASSIGN_STUDENT_CLASS_COACH_SCHEMA } from '../schemas'
import { SelectorCoach } from './selector-coach'
import { useSubmitAssignStudentClassCoach } from '../hooks/useSubmitAssignStudentClassCoach'
import { SelectorClass } from './selector-class'

export const FormAssignStudentClassCoach = () => {
  const submitAssignStudentClassCoach = useSubmitAssignStudentClassCoach()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {}
    },
    ADMIN_ASSIGN_STUDENT_CLASS_COACH_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitAssignStudentClassCoach)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <SelectorCoach />
        <SelectorClass />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{'Assign coach'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
