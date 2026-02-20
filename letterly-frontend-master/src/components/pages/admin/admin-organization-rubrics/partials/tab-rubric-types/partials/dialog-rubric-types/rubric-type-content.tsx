import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { RUBRIC_TYPE_SCHEMA } from './schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitRubricType } from './hooks/useSubmitRubricType'
import { RubricTypeDialogProps } from './types'
import { FormText } from '@/components/common/form/components/form-text'
import {
  FORM_FIELD,
  FORM_PLACEHOLDER,
  FORM_LABEL
} from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/consts'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { RubricTypeDto } from '@/services/LetterlyApi'
import { RubricNameFormSelector } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/rubric-name-form-selector'
import { FormNumber } from '@/components/common/form/components/form-number'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { Label } from '@/components/ui/label'

export const RubricTypeContent = ({ isEdit }: RubricTypeDialogProps) => {
  const handleSubmit = useSubmitRubricType(isEdit)
  const { dialogData } = useDialogContext<RubricTypeDto>()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        id: isEdit ? String(dialogData.id) : undefined,
        order: isEdit ? dialogData.order : 0,
        code: isEdit ? dialogData.code : undefined,
        rubric_type: isEdit ? dialogData.rubricType : undefined,
        rubric_name_id: isEdit
          ? {
              value: dialogData.rubricName.id,
              label: dialogData.rubricName.rubricName,
              id: dialogData.rubricName.id
            }
          : undefined,
        max_grade: isEdit ? dialogData.maxGrade : undefined,
        total_grade: isEdit ? dialogData.totalGrade : undefined
      }
    },
    RUBRIC_TYPE_SCHEMA
  )

  const onSubmit = form.handleSubmit(handleSubmit)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <RubricNameFormSelector />
        <FormText
          name={FORM_FIELD.RUBRIC_TYPE}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.RUBRIC_TYPE]}
          label={FORM_LABEL[FORM_FIELD.RUBRIC_TYPE]}
          className="w-full"
        />
        <FormText
          name={FORM_FIELD.CODE}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.CODE]}
          label={FORM_LABEL[FORM_FIELD.CODE]}
          className="w-full"
        />
        <Label>{FORM_LABEL[FORM_FIELD.TOTAL_GRADE]}</Label>
        <FormSwitch name={FORM_FIELD.TOTAL_GRADE} label={''} />
        <FormNumber
          name={FORM_FIELD.MAX_GRADE}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.MAX_GRADE]}
          label={FORM_LABEL[FORM_FIELD.MAX_GRADE]}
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
          <SubmitButton>{isEdit ? 'Update Rubric Type' : 'Add Rubric Type'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
