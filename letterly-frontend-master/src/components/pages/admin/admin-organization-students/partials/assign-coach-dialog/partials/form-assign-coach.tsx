import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { ASSIGN_COACH_SCHEMA } from '../schemas'
import { SelectorCoach } from './selector-coach'
import { useSubmitAssignCoach } from '../hooks/useSubmitAssignCoach'

export const FormAssignCoach = () => {
  const submitAssignCoach = useSubmitAssignCoach()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {}
    },
    ASSIGN_COACH_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitAssignCoach)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <SelectorCoach />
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
