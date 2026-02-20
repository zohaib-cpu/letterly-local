import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { KNOWLEDGE_POINT_CLASSIFICATION_DIALOG_SCHEMA } from '../schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { KnowledgePointClassificationDto } from '@/services/LetterlyApi'
import { KnowledgePointClassificationDialogProps } from '../types'
import { DialogKnowledgePointClassificationDelete } from '../dialog-knowledge-point-classification-delete'
import { useSubmitUpdateKnowledgePointClassification } from '../hooks/useSubmitUpdateKnowledgePoint'
import { useSubmitCreateKnowledgePointClassification } from '../hooks/useSubmitCreateKnowledgePointClassification'
import { FormText } from '@/components/common/form/components/form-text'
import { FormNumber } from '@/components/common/form/components/form-number'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'

export const KnowledgePointClassificationDialog = ({
  isEdit
}: KnowledgePointClassificationDialogProps) => {
  const { dialogData, handleClose } = useDialogContext<KnowledgePointClassificationDto>()
  const submitUpdate = useSubmitUpdateKnowledgePointClassification()
  const submitCreate = useSubmitCreateKnowledgePointClassification()

  const { id, knowledgePointClassificationName, order } = dialogData

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.NAME]: knowledgePointClassificationName ?? '',
        [FORM_FIELD.ORDER]: order ?? ''
      }
    },
    KNOWLEDGE_POINT_CLASSIFICATION_DIALOG_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid grid-cols-1 gap-4">
          <FormText
            label={FORM_LABEL[FORM_FIELD.NAME]}
            name={FORM_FIELD.NAME}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.NAME]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          <FormNumber
            label={FORM_LABEL[FORM_FIELD.ORDER]}
            name={FORM_FIELD.ORDER}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
            wrapperClass="w-2/4 space-y-2"
            min={0}
          />
        </div>
        <div className="flex justify-end gap-4 flex-wrap">
          {isEdit && (
            <DialogKnowledgePointClassificationDelete
              id={id}
              title={knowledgePointClassificationName}
              variant="button"
              onClose={handleClose}
            />
          )}
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{isEdit ? 'Update' : 'Add'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
