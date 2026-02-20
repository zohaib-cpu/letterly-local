import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form as FormProvider } from '@/components/ui/form'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { useOrganization } from '@/hooks/useOrganization'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { useState } from 'react'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { BIO_MAX_CHARS, FORM_FIELD, FORM_PLACEHOLDER } from './consts'
import { STUDENT_BIO_FORM_SCHEMA } from './schemas'
import { useParentStudent } from '@/services/query/useParentStudent'
import { cn } from '@/utils/cn'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingFieldset } from '@/components/common/view-loading/view-loading-fieldset'
import { Button } from '@/components/ui/button'
import { PenIcon } from 'lucide-react'
import { useUpdateStudentBio } from './hooks/useUpdateStudentBio'

export const StudentBio = ({ studentId }: { studentId: number }) => {
  const { organization } = useOrganization()
  const [editMode, setEditMode] = useState(false)

  const { data, isPending, isError, error } = useParentStudent([Number(studentId), organization])

  const getFormValues = () => ({
    [FORM_FIELD.BIO]: data?.rawData?.bioDescription ?? ''
  })

  const form = useFormWithSchema(
    {
      mode: 'all',
      values: getFormValues()
    },
    STUDENT_BIO_FORM_SCHEMA
  )

  const toggleEditMode = () => {
    setEditMode(!editMode)
    form.reset(getFormValues())
  }

  const { onSubmit } = useUpdateStudentBio(form, setEditMode, studentId)

  const bioValue = form.watch(FORM_FIELD.BIO) || ''
  const charCount = bioValue.length

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return <ViewLoadingFieldset className="mb-6" />
  }

  return (
    <Card
      className={cn('mb-6', {
        'border-2 border-primary': editMode,
        'rounded-lg': !editMode
      })}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Bio</CardTitle>
        <Button variant="ghost" onClick={toggleEditMode}>
          <PenIcon className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormTextArea
              name={FORM_FIELD.BIO}
              className={'min-h-[264px] w-full resize-none'}
              wrapperClass="space-y-2 grid items-center gap-4"
              disabled={!editMode}
              maxLength={BIO_MAX_CHARS}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.BIO]}
              variant="form"
            />
            {editMode && (
              <div className="text-right text-sm text-gray-600">
                {charCount}/{BIO_MAX_CHARS}
              </div>
            )}

            {editMode && (
              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outlined" onClick={toggleEditMode}>
                  Close
                </Button>
                <SubmitButton className="bg-primary text-white"> Save</SubmitButton>
              </div>
            )}
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  )
}
