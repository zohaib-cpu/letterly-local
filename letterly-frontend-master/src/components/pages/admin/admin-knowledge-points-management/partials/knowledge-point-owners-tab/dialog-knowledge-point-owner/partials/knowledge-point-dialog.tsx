import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { KNOWLEDGE_POINT_OWNER_DIALOG_SCHEMA } from '../schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitCreateKnowledgePointRelation } from '../hooks/useSubmitCreateKnowledgePointRelation'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../shared/consts'
import { FormNumber } from '@/components/common/form/components/form-number'
import { KnowledgePointSelector } from './knowledge-point-selector'
import { AssignmentsMultiSelector, ClassesMultiSelector, LessonsMultiSelector } from '../../shared'

export const KnowledgePointOwnerDialog = () => {
  const submitCreate = useSubmitCreateKnowledgePointRelation()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {}
    },
    KNOWLEDGE_POINT_OWNER_DIALOG_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid lg:grid-cols-2 gap-4">
          <KnowledgePointSelector />
          <FormNumber
            label={FORM_LABEL[FORM_FIELD.ORDER]}
            name={FORM_FIELD.ORDER}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
            wrapperClass="w-2/4 space-y-2"
            min={0}
          />
        </div>

        <div className="mt-4 mb-2">
          <p className="text-lg font-medium mb-1">Select the destination:</p>
          <p className="text-sm text-gray-500">
            Choose where you want to assign KnowledgePoint relations to
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <ClassesMultiSelector />
          <LessonsMultiSelector />
          <AssignmentsMultiSelector />
        </div>
        <p className="text-lg italic">
          Note: If nothing is selected, the Knowledge Point relationship will be assigned to the
          entire organization
        </p>
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>Add</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
