import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { KNOWLEDGE_POINT_DIALOG_SCHEMA } from '../schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitCreateKnowledgePoint } from '../hooks/useSubmitCreateKnowledgePoint'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { KnowledgePointDto } from '@/services/LetterlyApi'
import { KnowledgePointDialogProps } from '../types'
import { useSubmitUpdateKnowledgePoint } from '../hooks/useSubmitUpdateKnowledgePoint'
import { DialogKnowledgePointDelete } from '../dialog-knowledge-point-delete'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormText } from '@/components/common/form/components/form-text'
import { FormNumber } from '@/components/common/form/components/form-number'
import { ClassificationSelector } from './classification-selector'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'

export const KnowledgePointDialog = ({ isEdit }: KnowledgePointDialogProps) => {
  const { dialogData, handleClose } = useDialogContext<KnowledgePointDto>()
  const submitUpdate = useSubmitUpdateKnowledgePoint()
  const submitCreate = useSubmitCreateKnowledgePoint()

  const { id, knowledgePointName, knowledgePointClassification, order } = dialogData

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.NAME]: knowledgePointName ?? '',
        [FORM_FIELD.ORDER]: order ?? '',
        [FORM_FIELD.CLASSIFICATION]: createSelectOptionSafe(
          knowledgePointClassification,
          'knowledgePointClassificationName'
        )
      }
    },
    KNOWLEDGE_POINT_DIALOG_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid grid-cols-2 gap-4">
          <FormText
            label={FORM_LABEL[FORM_FIELD.NAME]}
            name={FORM_FIELD.NAME}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.NAME]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          <ClassificationSelector />
          <FormNumber
            label={FORM_LABEL[FORM_FIELD.ORDER]}
            name={FORM_FIELD.ORDER}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
            wrapperClass="w-2/4 space-y-2"
            min={0}
          />
        </div>
        <div className="flex justify-end gap-4">
          {isEdit && (
            <DialogKnowledgePointDelete
              id={id}
              title={knowledgePointName}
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
