import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Form as FormProvider } from '@/components/ui/form'

import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { useUserProfile } from '@/services/query/useUserProfile'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { useState } from 'react'
import { PenIcon } from 'lucide-react'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { useParentChildDetails } from '../../../../../../hooks/useParentChildDetails'
import { BIO_FORM_SCHEMA } from './schemas'
import { BIO_MAX_CHARS, FORM_FIELD, FORM_PLACEHOLDER } from './consts'
import { useSubmitUpdateBio } from './hooks/useSubmitUpdateBio'

export const BioTab = () => {
  const { parentHeaders, isParentChildScope } = useParentChildDetails()
  const [editMode, setEditMode] = useState(false)
  const { data } = useUserProfile([
    {
      headers: parentHeaders
    }
  ])

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.BIO]: data?.rawData?.bioDescription ?? ''
      }
    },
    BIO_FORM_SCHEMA
  )

  const toggleEditMode = () => {
    setEditMode(!editMode)
    form.reset({
      [FORM_FIELD.BIO]: data?.rawData?.bioDescription ?? ''
    })
  }

  const { onSubmit } = useSubmitUpdateBio(form, setEditMode)

  const bioValue = form.watch(FORM_FIELD.BIO) || ''
  const charCount = bioValue.length

  const formClass = (editMode: boolean) =>
    `${editMode ? 'border-2 border-primary' : ''} p-4 rounded-lg`

  return (
    <Card className={`mb-6 ${formClass(editMode)}`}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Bio</CardTitle>
        <Button disabled={isParentChildScope} variant="ghost" onClick={toggleEditMode}>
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
