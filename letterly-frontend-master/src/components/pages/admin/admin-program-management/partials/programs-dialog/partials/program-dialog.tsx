import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { PROGRAM_SCHEMA } from '../schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitCreateProgram } from '../hooks/useSubmitCreateProgram'
import { ProgramDialogProps } from '../types'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { ProgramDto } from '@/services/LetterlyApi'
import { FormText } from '@/components/common/form/components/form-text'
import { FormNumber } from '@/components/common/form/components/form-number'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { useSubmitUpdateProgram } from '../hooks/useSubmitUpdateProgram'
import { DeleteProgramDialog } from '../delete-program-dialog'

export const ProgramDialog = ({ isEdit }: ProgramDialogProps) => {
  const { dialogData, handleClose } = useDialogContext<ProgramDto>()
  const { subscription, programName, id, order } = dialogData
  const submitCreate = useSubmitCreateProgram()
  const submitUpdate = useSubmitUpdateProgram()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.SUBSCRIPTION]: subscription ?? false,
        // Language field is hidden - automatically set to English in submit handler
        // Cost USD field is hidden - automatically set to 0 in submit handler
        // Subscription date fields are hidden - not mandatory
        [FORM_FIELD.PROGRAM_NAME]: programName ?? undefined,
        [FORM_FIELD.ORDER]: order ?? undefined
      }
    },
    PROGRAM_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid grid-cols-2 gap-4">
          <FormText
            label={FORM_LABEL[FORM_FIELD.PROGRAM_NAME]}
            name={FORM_FIELD.PROGRAM_NAME}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.PROGRAM_NAME]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          {/* Language field is hidden - automatically set to English in submit handler */}
          {/* Cost USD field is hidden - automatically set to 0 in submit handler */}
          {/* Subscription date fields are hidden - not mandatory */}
          <FormNumber
            label={FORM_LABEL[FORM_FIELD.ORDER]}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
            name={FORM_FIELD.ORDER}
            wrapperClass="space-y-2"
            min={0}
          />
        </div>
        <FormSwitch label={FORM_LABEL[FORM_FIELD.SUBSCRIPTION]} name={FORM_FIELD.SUBSCRIPTION} />

        <div className="flex justify-between gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <div className="flex gap-4">
            {isEdit && (
              <DeleteProgramDialog
                id={Number(id)}
                variant="button"
                onClose={handleClose}
                programName={programName}
              />
            )}
            <SubmitButton>{isEdit ? 'Update Program' : 'Add Program'}</SubmitButton>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
