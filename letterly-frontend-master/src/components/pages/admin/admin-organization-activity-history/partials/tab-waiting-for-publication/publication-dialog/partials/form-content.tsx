import { FormProvider } from 'react-hook-form'
import { DialogClose } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import Tabs from '@/components/common/tabs/tabs'
import { PublicationTagsContent } from './publication-tags-content'
import { AssignmentTagsContent } from './assignment-tags-content'
import { DocumentTagTypeDto } from '@/services/LetterlyApi'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { PUBLICATION_DIALOG_SCHEMA } from '../schemas'
import { FORM_FIELD } from '../consts'
import { mapTagValueByFieldType } from '@/components/common/admin-assignment-dialog/utils'
import { FormRootError } from '@/components/common/form/components/form-root-error'

export const FormContent = ({
  tagsData,
  documentTags,
  onSubmit
}: {
  tagsData: any
  documentTags: any
  onSubmit: (data: any) => void
}) => {
  const allTags = tagsData?.rawData?.data || []
  const existingTags = documentTags?.rawData || []

  const getTagValues = (scope: string) => {
    return allTags
      .filter((item: DocumentTagTypeDto) => item.documentTagTypeScope?.code === scope)
      .map((tag: DocumentTagTypeDto) => {
        const existingData = existingTags.find(
          (item: any) => Number(item?.documentTagType?.id) === Number(tag.id)
        )

        return {
          documentTagTypeId: tag.id,
          metaDataValue: existingData
            ? mapTagValueByFieldType(
                tag,
                existingData.metaDataValue,
                scope === 'ASSIGNMENT_TIME' || tag.keywordValue !== null
              )
            : (tag.keywordValue?.keywordType ?? undefined),
          disabled: scope === 'ASSIGNMENT_TIME' || tag.keywordValue !== null
        }
      })
  }

  const publicationTagValues = getTagValues('PUBLICATION_TIME')
  const assignmentTagValues = getTagValues('ASSIGNMENT_TIME')

  const form = useFormWithSchema(
    {
      mode: 'all',
      context: {
        documentTags: allTags
      },
      defaultValues: {
        [FORM_FIELD.ASSIGNMENT_TAGS]: assignmentTagValues,
        [FORM_FIELD.PUBLICATION_TAGS]: publicationTagValues
      }
    },
    PUBLICATION_DIALOG_SCHEMA
  )

  const publicationTags = allTags.filter(
    (item: DocumentTagTypeDto) => item.documentTagTypeScope?.code === 'PUBLICATION_TIME'
  )

  const assignmentTags = allTags.filter(
    (item: DocumentTagTypeDto) => item.documentTagTypeScope?.code === 'ASSIGNMENT_TIME'
  )

  const tabsData = [
    {
      label: 'Assignment tags',
      id: 'assignment-tags',
      content: <AssignmentTagsContent filteredData={assignmentTags} />
    },
    {
      label: 'Publication tags',
      id: 'publication-tags',
      content: <PublicationTagsContent filteredData={publicationTags} />
    }
  ]

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Tabs tabs={tabsData} className="overflow-clip" tabContentClassName="flex gap-2 flex-col" />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>Publish</SubmitButton>
        </div>
        <FormRootError />
      </form>
    </FormProvider>
  )
}
