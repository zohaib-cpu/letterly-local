import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { RUBRIC_NAME_SCHEMA } from './schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitRubricName } from './hooks/useSubmitRubricName'
import { RubricNameDialogProps } from './types'
import { FormText } from '@/components/common/form/components/form-text'
import {
  FORM_FIELD,
  FORM_PLACEHOLDER,
  FORM_LABEL
} from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/consts'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { RubricNameDto } from '@/services/LetterlyApi'
import { FormNumber } from '@/components/common/form/components/form-number'

export const RubricNameContent = ({ isEdit }: RubricNameDialogProps) => {
  const submitCreate = useSubmitRubricName(isEdit)
  const { dialogData } = useDialogContext<RubricNameDto>()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        rubric_name: isEdit ? dialogData.rubricName : '',
        id: dialogData.id ?? 0,
        order: isEdit ? dialogData.order : 0
      }
    },
    RUBRIC_NAME_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <FormText
          name={FORM_FIELD.RUBRIC_NAME}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.RUBRIC_NAME]}
          label={FORM_LABEL[FORM_FIELD.RUBRIC_NAME]}
          className="w-full"
        />
        <FormNumber
          name={FORM_FIELD.ORDER}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
          label={FORM_LABEL[FORM_FIELD.ORDER]}
          className="w-full"
        />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{isEdit ? 'Update Rubric Name' : 'Add Rubric Name'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
