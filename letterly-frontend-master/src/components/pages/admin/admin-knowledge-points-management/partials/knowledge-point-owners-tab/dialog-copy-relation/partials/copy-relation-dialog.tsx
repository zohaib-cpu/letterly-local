import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { COPY_RELATION_DIALOG_SCHEMA } from '../schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitCreateCopyKnowledgePointRelation } from '../hooks/useSubmitCreateCopyKnowledgePointRelation'
import { AssignmentsMultiSelector, ClassesMultiSelector, LessonsMultiSelector } from '../../shared'
import { ClassFromSelector } from './class-from-selector'
import { LessonFromSelector } from './lesson-from-selector'
import { AssignmentFromSelector } from './assignment-from-selector'

export const CopyRelationDialog = () => {
  const submitCreate = useSubmitCreateCopyKnowledgePointRelation()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {}
    },
    COPY_RELATION_DIALOG_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="mb-2">
          <p className="text-lg font-medium mb-1">Select the source:</p>
          <p className="text-sm text-gray-500">
            Choose from where you want to copy KnowledgePoint relations
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-4">
          <ClassFromSelector />
          <LessonFromSelector />
          <AssignmentFromSelector />
        </div>

        <div className="mt-4 mb-2">
          <p className="text-lg font-medium mb-1">Select the destination:</p>
          <p className="text-sm text-gray-500">
            Choose where you want to copy KnowledgePoint relations to
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-4">
          <ClassesMultiSelector />
          <LessonsMultiSelector />
          <AssignmentsMultiSelector />
        </div>

        <p className="text-lg italic">
          Note: If nothing is selected, all KnowledgePoint relations from organization level will be
          copied
        </p>

        <div className="flex justify-end gap-4 mt-4">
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
