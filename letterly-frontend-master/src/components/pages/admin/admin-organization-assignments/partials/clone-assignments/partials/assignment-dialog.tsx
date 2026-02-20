import { FormProvider } from 'react-hook-form'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { DialogClose } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { ClassSelect } from '@/components/common/admin-assignment-dialog/partials/class-select'
import { useState } from 'react'
import { ClassTopicSelect } from '@/components/common/admin-assignment-dialog/partials/class-topic-select'
import { AssignmentDto } from '@/services/LetterlyApi'
import { CLONE_ASSIGNMENT_SCHEMA } from '@/components/pages/admin/admin-organization-assignments/partials/clone-assignments/schemas'
import { useSubmitCloneAssignment } from '@/components/pages/admin/admin-organization-assignments/partials/clone-assignments/hooks/useSubmitCloneAssignment'
import { urlParamsHelper } from '@/utils/url-param-helper'
import { URL_PARAMS } from '@/data/url-params'
import { useRouter } from 'next/navigation'

export const CloneAssignmentDialog = () => {
  const { dialogData } = useDialogContext<AssignmentDto>()
  const [selectedClass, setSelectedClass] = useState<number | undefined>(undefined)
  const [assignmentUrl, setAssignmentUrl] = useState<string | undefined>(undefined)
  const router = useRouter()

  const form = useFormWithSchema(
    {
      mode: 'all'
    },
    CLONE_ASSIGNMENT_SCHEMA
  )

  const handleSubmit = useSubmitCloneAssignment(
    dialogData.id,
    dialogData.assignmentName,
    setAssignmentUrl
  )

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="flex gap-4 flex-col">
        <ClassSelect onClassChange={setSelectedClass} />
        <ClassTopicSelect selectedClass={selectedClass} />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Close
            </Button>
          </DialogClose>
          <SubmitButton>Clone assignment</SubmitButton>
          {assignmentUrl && (
            <DialogClose>
              <Button
                type="button"
                onClick={() =>
                  urlParamsHelper.updateUrl(
                    [
                      { name: URL_PARAMS.ASSIGNMENT_ID, value: assignmentUrl },
                      { name: 'cloned', value: 'true' }
                    ],
                    router,
                    true,
                    {
                      navigationType: 'push',
                      scroll: false
                    }
                  )
                }
                variant="link"
              >
                Go to assignment
              </Button>
            </DialogClose>
          )}
        </div>
      </form>
    </FormProvider>
  )
}
