import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { ASSIGN_PARENT_SCHEMA } from '../schemas'
import { SelectorParent } from './selector-parent'
import { RelationshipSelect } from '../../../../../shared/shared-profile/partials/students-tab/partials/new-student-dialog/partials/relationship-select'
import { useSubmitAssignParent } from '../hooks/useSubmitAssignParent'

export const FormAssignParent = () => {
  const submitAssignParent = useSubmitAssignParent()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {}
    },
    ASSIGN_PARENT_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitAssignParent)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <SelectorParent />
        <RelationshipSelect />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{'Assign parent'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
